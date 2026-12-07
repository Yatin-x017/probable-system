# Backend handoff

Frontend currently reads typed mock data from `lib/mock/index.ts`.

## Mock-to-table mapping

- `leads` → `leads` table (`POST /api/brief` from `/start`, Kanban updates from `/studio`)
- `projects`, `milestones`, `deliverables` → `projects`, `milestones`, `deliverables` tables (AMS & Client Portal)
- `invoices` → `invoices` + `payments` tables (Quote, Razorpay checkout, Receipt, Revenue tracker)
- `followUps` → `follow_ups` table
- `goals` → `goals` table

## Integration hooks (`// TODO(backend)`)

- `lib/auth.ts`: `getCurrentUser()` — replace dev owner stub with signed session cookie check.
- `lib/payments.ts`: `createOrder()` and `openCheckout()` — call `POST /api/checkout/order` and open Razorpay Standard Checkout; verify webhook HMAC in `POST /api/webhooks/razorpay`.
- Forms (`/start`, `/contact`, `/client/login`, `/studio/login`, `/studio/cms`) currently use client preview validation (`components/interactive.tsx`) and should post to server actions or API routes once Postgres & Resend are wired.
