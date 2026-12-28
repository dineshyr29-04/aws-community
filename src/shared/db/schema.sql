-- ============================================================================
-- AWS Student Community Day Mangaluru — Production Supabase Postgres Schema
-- Owner: Dinesh (Web Dev Head)
-- Safe to run in Supabase Dashboard -> SQL Editor (idempotent)
-- ============================================================================

create extension if not exists pgcrypto;

-- Shared updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. Attendee Profiles (linked to login: Full Name + Email + Campus ID)
-- ----------------------------------------------------------------------------
create table if not exists public.attendee_profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null,
  campus_id text unique not null,
  college text,
  designation text not null default 'Student',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_attendee_profiles_updated_at on public.attendee_profiles;
create trigger trg_attendee_profiles_updated_at
  before update on public.attendee_profiles
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 2. Bookings (Main Student Pass + KonfHub Add-ons such as Poster Add-on)
-- ----------------------------------------------------------------------------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  attendee_id uuid references public.attendee_profiles(id) on delete set null,
  attendee_email text not null,
  booking_ref text unique not null,
  konfhub_ticket_id text unique,
  konfhub_registration_id bigint,
  konfhub_order_id text,
  konfhub_payment_id text,
  ticket_id bigint,
  ticket_type text not null default 'Student Pass',
  verified_amount_inr integer not null default 399,
  refund_type integer not null default 0 check (refund_type in (0, 1, 2)),
  refund_amount_inr integer not null default 0,
  status text not null default 'verifying'
    check (status in ('none', 'verifying', 'confirmed', 'failed', 'cancelled')),
  is_add_on boolean not null default false,
  parent_booking_id text,
  konfhub_ticket_url text,
  raw_payload jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_bookings_attendee_email
  on public.bookings (lower(attendee_email));
create index if not exists idx_bookings_status
  on public.bookings (status);
create index if not exists idx_bookings_parent_booking_id
  on public.bookings (parent_booking_id)
  where parent_booking_id is not null;
create index if not exists idx_bookings_ticket_id
  on public.bookings (ticket_id);

drop trigger if exists trg_bookings_updated_at on public.bookings;
create trigger trg_bookings_updated_at
  before update on public.bookings
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Unmatched / Support Queue (email mismatches, delayed webhooks, claims)
-- ----------------------------------------------------------------------------
create table if not exists public.unmatched_bookings (
  id uuid primary key default gen_random_uuid(),
  konfhub_ticket_id text,
  konfhub_order_id text,
  attendee_email text not null,
  booking_ref text,
  reason text not null,
  status text not null default 'open'
    check (status in ('open', 'resolved', 'ignored')),
  raw_payload jsonb,
  resolved_by uuid,
  resolution_note text,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_unmatched_bookings_status
  on public.unmatched_bookings (status);

-- ----------------------------------------------------------------------------
-- 4. Coupons (1 snack coupon per confirmed Student Pass; extensible types)
-- ----------------------------------------------------------------------------
create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  coupon_type text not null default 'snack',
  staff_code text unique not null,
  qr_token text unique not null,
  status text not null default 'available'
    check (status in ('available', 'redeemed', 'invalidated')),
  redeemed_at timestamptz,
  redeemed_by uuid,
  invalidated_at timestamptz,
  created_at timestamptz not null default now(),
  unique (booking_id, coupon_type)
);

create index if not exists idx_coupons_status
  on public.coupons (status);

-- ----------------------------------------------------------------------------
-- 5. Redemption Audit Logs (immutable history of every scan/invalidation)
-- ----------------------------------------------------------------------------
create table if not exists public.redemption_logs (
  id uuid primary key default gen_random_uuid(),
  coupon_id uuid references public.coupons(id) on delete set null,
  staff_user_id uuid not null,
  raw_code text,
  outcome text not null
    check (outcome in ('redeemed', 'already_redeemed', 'invalid', 'invalidated_by_refund')),
  created_at timestamptz not null default now()
);

create index if not exists idx_redemption_logs_created_at
  on public.redemption_logs (created_at desc);

-- ----------------------------------------------------------------------------
-- 6. Staff Roles (RBAC for /staff/* and /api/admin/*)
-- ----------------------------------------------------------------------------
create table if not exists public.staff_roles (
  user_id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text,
  role text not null
    check (role in ('event_admin', 'registration_support', 'food_staff', 'event_lead')),
  assigned_by text,
  assigned_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 7. Event Content CMS (Agenda, Speakers, Partners, FAQ, Checkout URL)
-- ----------------------------------------------------------------------------
create table if not exists public.event_content (
  key text primary key
    check (key in ('agenda', 'speakers', 'partners', 'faqs', 'checkout_config')),
  content jsonb not null,
  is_published boolean not null default false,
  updated_by uuid,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_event_content_updated_at on public.event_content;
create trigger trg_event_content_updated_at
  before update on public.event_content
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 8. Atomic RPC: Single-Redemption Coupon Scanner (race-condition safe)
-- ----------------------------------------------------------------------------
create or replace function public.redeem_coupon(
  p_code text,
  p_staff_user_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_coupon public.coupons%rowtype;
  v_clean text := upper(trim(coalesce(p_code, '')));
begin
  if v_clean = '' then
    insert into public.redemption_logs (coupon_id, staff_user_id, raw_code, outcome)
    values (null, p_staff_user_id, v_clean, 'invalid');
    return jsonb_build_object('outcome', 'invalid', 'reason', 'empty_code');
  end if;

  -- Try atomic redeem first (accepts either staff_code or qr_token)
  update public.coupons
  set status = 'redeemed',
      redeemed_at = now(),
      redeemed_by = p_staff_user_id
  where (upper(staff_code) = v_clean or qr_token = trim(p_code))
    and status = 'available'
  returning * into v_coupon;

  if found then
    insert into public.redemption_logs (coupon_id, staff_user_id, raw_code, outcome)
    values (v_coupon.id, p_staff_user_id, v_clean, 'redeemed');
    return jsonb_build_object(
      'outcome', 'redeemed',
      'couponId', v_coupon.id,
      'staffCode', v_coupon.staff_code,
      'couponType', v_coupon.coupon_type,
      'redeemedAt', v_coupon.redeemed_at
    );
  end if;

  -- Not redeemed: inspect why (already_redeemed vs invalidated vs invalid)
  select * into v_coupon
  from public.coupons
  where upper(staff_code) = v_clean or qr_token = trim(p_code)
  limit 1;

  if not found then
    insert into public.redemption_logs (coupon_id, staff_user_id, raw_code, outcome)
    values (null, p_staff_user_id, v_clean, 'invalid');
    return jsonb_build_object('outcome', 'invalid', 'reason', 'not_found');
  end if;

  if v_coupon.status = 'redeemed' then
    insert into public.redemption_logs (coupon_id, staff_user_id, raw_code, outcome)
    values (v_coupon.id, p_staff_user_id, v_clean, 'already_redeemed');
    return jsonb_build_object(
      'outcome', 'already_redeemed',
      'couponId', v_coupon.id,
      'staffCode', v_coupon.staff_code,
      'redeemedAt', v_coupon.redeemed_at
    );
  end if;

  insert into public.redemption_logs (coupon_id, staff_user_id, raw_code, outcome)
  values (v_coupon.id, p_staff_user_id, v_clean, 'invalid');
  return jsonb_build_object(
    'outcome', 'invalid',
    'reason', 'invalidated',
    'couponId', v_coupon.id,
    'staffCode', v_coupon.staff_code
  );
end;
$$;

-- ----------------------------------------------------------------------------
-- 9. Helper RPC: Invalidate unused coupons on KonfHub cancel/refund
-- ----------------------------------------------------------------------------
create or replace function public.invalidate_unused_coupons_for_booking(
  p_booking_id uuid,
  p_actor_id uuid
)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  with invalidated as (
    update public.coupons
    set status = 'invalidated',
        invalidated_at = now()
    where booking_id = p_booking_id
      and status = 'available'
    returning id, staff_code
  )
  insert into public.redemption_logs (coupon_id, staff_user_id, raw_code, outcome)
  select id, p_actor_id, staff_code, 'invalidated_by_refund'
  from invalidated;

  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

-- ----------------------------------------------------------------------------
-- 10. Row Level Security (Lock down private data; server uses service_role)
-- ----------------------------------------------------------------------------
alter table public.attendee_profiles enable row level security;
alter table public.bookings enable row level security;
alter table public.unmatched_bookings enable row level security;
alter table public.coupons enable row level security;
alter table public.redemption_logs enable row level security;
alter table public.staff_roles enable row level security;
alter table public.event_content enable row level security;

-- Public read access ONLY for published event_content
drop policy if exists "Public can read published event content" on public.event_content;
create policy "Public can read published event content"
  on public.event_content
  for select
  using (is_published = true);

-- Revoke public execute on security-definer RPCs; only service_role calls them
revoke execute on function public.redeem_coupon(text, uuid) from anon, authenticated;
revoke execute on function public.invalidate_unused_coupons_for_booking(uuid, uuid) from anon, authenticated;
