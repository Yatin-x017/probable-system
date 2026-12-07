# yats frontend

Freelance web & brand design portfolio, conversion flow, client portal, and studio workspace built with Next.js App Router, TypeScript, and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Scripts

- `npm run dev` — start Next.js development server
- `npm run build` — build production bundle
- `npm run lint` — run ESLint
- `npm run check:design` — run headless Chrome design checks & capture core screenshots
- `npm run qa` — verify all registry routes and states at 1440px and 390px and capture screenshots to `qa/screens/`

## Registry & preview routes

- `lib/page-registry.ts` is the single source of truth for every page and state (`public`, `convert`, `client`, `studio`, `system`).
- Visit `/studio/admin#pages-and-states` to filter, search, open, or preview any page or forced state.
- Preview chrome lives at `/preview/[id]` (owner-only in production, `noindex`).

## Folder structure

- `app/(public)/` — public portfolio, services, care plans, about, contact, legal, and system error pages
- `app/(convert)/` — project brief (`/start`), quote (`/quote/[ref]`), checkout (`/checkout/[ref]`, `/secure`), receipt (`/receipt/[ref]`), and confirmation (`/thanks`)
- `app/(client)/` — client portal login, link sent, project progress, and deliverables
- `app/(studio)/` — studio login, CRM, AMS, Admin, CMS, Cold Mail, Revenue, Follow-ups, Goals, and preview routes
- `components/` — shared UI primitives, site chrome, studio charts, and interactive views
- `lib/` — typed mock data, page registry, auth stub, payment stub, and forced-state helper
- `scripts/qa.mjs` — automated headless Chrome QA & screenshot runner

## Deployment

1. Copy `.env.example` to `.env.local` for local overrides, or set environment variables in your hosting dashboard (never commit real secrets).
2. Run a production build:

```bash
npm install
npm run build
```

3. Deploy to **Cloudflare** (Next.js App Router via OpenNext / Cloudflare Workers) or **Vercel** (output `.next`), and attach the custom domain `yatinsharma.is-a.dev` via `is-a-dev/register` once the production host target is verified.
