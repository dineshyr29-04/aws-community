# AWS Student Community Day Mangaluru — Web Platform

Single-deployment Next.js App Router application (public site, signed-in attendee hub, inbuilt `/api/*` backend, KonfHub webhook sync, snack coupon scanner, and 1080×1350 LinkedIn poster generator).

## Feature-Vertical Ownership

| Owner | Feature Folders | Routes & APIs |
|---|---|---|
| **Web Dev Head** | `src/features/auth`, `src/features/booking`, `src/features/support`, `src/shared/db` | `/auth`, `/tickets`, `/my-event`, `/staff/support`, `/api/webhooks/konfhub` |
| **Frontend** | `src/features/public-site`, `src/shared/ui` | `/` |
| **Backend** | `src/features/coupon`, `src/features/staff` | `/staff/scan`, `/staff/overview`, `/api/coupons/redeem` |
| **Third Member** | `src/features/poster`, `src/content` | `/poster`, `src/content/event.ts` |

## Rules
1. Work only inside your assigned `src/features/<name>/` folder.
2. Features may import each other **only** via `@/features/<name>` (`index.ts`).
3. `src/app/` routes must stay thin wrappers importing from `@/features/*`.
4. Only the Web Dev Head merges database migrations (`src/shared/db/`).
5. Use `NEXT_PUBLIC_USE_MOCK_BOOKING=true` in `.env.local` so `/my-event`, `<CouponCard />`, and `/poster` work before live KonfHub keys are wired.
