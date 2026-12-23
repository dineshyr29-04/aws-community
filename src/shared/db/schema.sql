-- Supabase Postgres Starter Schema for AWS SCD Mangaluru
-- Owner: Dinesh (Web Dev Head)

create table if not exists public.attendee_profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null,
  campus_id text unique not null,
  college text,
  designation text default 'Student',
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  attendee_id uuid references public.attendee_profiles(id) on delete set null,
  attendee_email text not null,
  booking_ref text unique not null,
  konfhub_ticket_id text unique,
  konfhub_order_id text,
  ticket_type text not null default 'Student Pass',
  verified_amount_inr integer not null default 399,
  status text not null check (status in ('none', 'verifying', 'confirmed', 'failed', 'cancelled')),
  konfhub_ticket_url text,
  raw_payload jsonb,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  coupon_type text not null default 'snack',
  staff_code text unique not null,
  qr_token text unique not null,
  status text not null default 'available' check (status in ('available', 'redeemed', 'invalidated')),
  redeemed_at timestamptz,
  redeemed_by uuid,
  created_at timestamptz not null default now(),
  unique (booking_id, coupon_type)
);

create table if not exists public.redemption_logs (
  id uuid primary key default gen_random_uuid(),
  coupon_id uuid references public.coupons(id) on delete set null,
  staff_user_id uuid not null,
  outcome text not null check (outcome in ('redeemed', 'already_redeemed', 'invalid')),
  created_at timestamptz not null default now()
);

create table if not exists public.staff_roles (
  user_id uuid primary key,
  email text unique not null,
  role text not null check (role in ('event_admin', 'registration_support', 'food_staff', 'event_lead')),
  assigned_at timestamptz not null default now()
);
