# AWS Student Community Day Mangaluru

The official web platform for **AWS Student Community Day Mangaluru** — a one-day, in-person student conference organised by the **AWS Student Builder Group at Yenepoya University**.

- **Tentative Date:** Saturday, 20 March 2027
- **Proposed Venue:** Yenepoya University, Deralakatte Campus, Mangaluru
- **Expected Audience:** ~500 students
- **Student Pass:** ₹399 (event entry, snack kit, goodie kit & event ID card; lunch self-arranged)

---

## Architecture

Single-deployment **Next.js 15 (App Router)** application with **TypeScript**, **Tailwind CSS**, and inbuilt **`/api/*` Route Handlers** backed by **Supabase Postgres**.

- **KonfHub** handles hosted checkout, payments & refunds, official entry ticket emails, entry QR codes, and venue check-in.
- **This Platform** handles the public event site, attendee login (`Full Name`, `Email`, `Campus ID`), booking status & reconciliation, Welcome Pass, snack kit coupon & atomic redemption, LinkedIn poster studio, and staff operations.

### Routes Overview

| Route | Purpose | Access |
|---|---|---|
| `/` | Public event page (Hero, Track Matrix, Agenda in IST, Speakers, Partners, Venue & FAQ) | Public |
| `/auth` | Attendee sign-in (Full Name, Email, Campus ID) | Public |
| `/tickets` | Student Pass details & KonfHub checkout handoff | Signed-in |
| `/my-event` | Attendee hub (Welcome Pass, booking status & quick links) | Signed-in |
| `/coupons` | Food Coupon QR & short staff lookup code | Signed-in |
| `/poster` | 1080 × 1350 LinkedIn Poster Studio (PNG export + caption) | Public / Attendee |
| `/staff/scan` | Food-counter coupon scanner & redemption | Staff |
| `/staff/support` | Registration support & unmatched booking queue | Staff |
| `/staff/overview` | Event lead totals & operations summary | Staff |
| `/privacy` | Privacy policy | Public |
| `/refund-policy` | Cancellation & refund policy | Public |

### Directory Structure

```text
src/
├── app/            # Thin Next.js App Router pages & inbuilt /api/* endpoints
├── content/        # Structured event content (agenda, speakers, partners, FAQ)
├── features/       # Isolated feature modules (each exposes a public index.ts)
│   ├── auth/
│   ├── booking/
│   ├── coupon/
│   ├── poster/
│   ├── public-site/
│   ├── staff/
│   └── support/
└── shared/         # Shared UI, auth session helper, config, and DB schema/mocks
```

---

## Local Development

### Prerequisites
- Node.js 20+ (CI runs on Node 22)
- npm

### Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

By default, `.env.example` sets:

```env
NEXT_PUBLIC_USE_MOCK_BOOKING="true"
```

This enables mock confirmed booking data from `src/shared/db/mock.ts` so UI and feature development work locally without live Supabase or KonfHub credentials.

### Environment Variables

See [`.env.example`](.env.example) for the full list:

- `NEXT_PUBLIC_KONFHUB_CHECKOUT_URL` — Public KonfHub checkout URL
- `NEXT_PUBLIC_USE_MOCK_BOOKING` — `"true"` for local mock mode, `"false"` for live mode
- `SESSION_SECRET` — Random 32+ character secret for signing session cookies
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` — Supabase Postgres credentials (server-side service key is never committed or exposed client-side)
- `KONFHUB_WEBHOOK_SECRET` / `KONFHUB_API_KEY` / `KONFHUB_EVENT_ID` — KonfHub webhook & API verification credentials

---

## Database Schema

The starter Supabase Postgres schema lives in [`src/shared/db/schema.sql`](src/shared/db/schema.sql):

- `attendee_profiles` — Attendee profile (`email`, `full_name`, `campus_id`, `college`, `designation`)
- `bookings` — Verified KonfHub booking state & references
- `coupons` — Distinct snack/event coupons with unique `staff_code` and `qr_token`
- `redemption_logs` — Audit log of redemption attempts (`redeemed`, `already_redeemed`, `invalid`)
- `staff_roles` — Role-based staff permissions (`event_admin`, `registration_support`, `food_staff`, `event_lead`)

---

## Contributing & CI

- **Feature isolation:** Keep changes inside the relevant `src/features/<feature>/` folder. Import across features **only** through `@/features/<feature>` (`index.ts`).
- **Pull requests:** Do not push directly to `main`. Create a feature branch and open a Pull Request into `main`.
- **Database migrations:** Do not commit `.env` files or apply unreviewed schema changes — request migrations before updating `schema.sql`.
- **CI Workflows:**
  - **Frontend CI** (`.github/workflows/frontend-ci.yml`) — Runs TypeScript checks, `public/` safety checks, and production build on frontend changes.
  - **Backend CI** (`.github/workflows/backend-ci.yml`) — Runs `.env` leak checks, DB schema checks, TypeScript checks, and production build on backend/API/auth changes.

### Local Verification

```bash
npx tsc --noEmit
npm run build
```

---

## Disclaimer

Student-led community event organised by the AWS Student Builder Group at Yenepoya University. AWS and Amazon Web Services are trademarks of Amazon.com, Inc. or its affiliates.
