# yats: FULL PROJECT CONTEXT (VERSION 3)

Paste this file (or the zip) into a new chat to continue. Version 3 adds: the consolidated render board (44 pages), the consistency fixes, the PRD, the TRD, the chosen stack and costs, and the frontend-first build plan. Earlier context is kept in `previous-context/` (v1, v2).

---

## 1. WHAT THIS IS

yats is a freelance web and brand design practice for small businesses. Owner: Yatin (student and freelance web developer, India). The product is two things in one codebase:

1. A portfolio and sales site (public), with a path from brief to quote to deposit.
2. The studio system behind it: CRM, account management (AMS), admin, CMS, cold mail, revenue tracker, follow-ups, goals, plus a small client portal.

Renders are done (44 pages, liquid-glass style). The next step is code, **frontend first**, with mock data, then backend.

Aakash Mehra's site was a layout and feel reference only (floating pill nav, sky hero, glass tiles, script accent). None of his clients, quotes, photos or name are used. (A leftover "Aakash Mehra" placeholder in the checkout card was removed in v3.)

Live render board (private artifact, owner only): https://claude.ai/artifact/YQ15mJXbtHazg6viAhzDkF

---

## 2. BRAND RULES (unchanged)

- **Logo:** paper plane plus lowercase "yats" wordmark. Variants: primary, stacked, app icon, reversed, one colour, on the sky (keel turns gold). Clear space x on every side. Under 20 px use the solid version.
- **Colours:** Night `#0C1B3A`, Deep sky `#1F56BD`, Open sky `#4F93E8`, High sky `#8FD0FF`, Mist `#E0ECFC`, Sun `#FFD66B` (one accent per layout).
- **Type:** Manrope 400, 600, 800. Names and headings lowercase, tracking -0.04em. Body in sentence case. Never more than two weights in one block. Caveat 600 for **one** script line per page.
- **Plane SVG** (viewBox `0 0 75 70`): light `#8FD0FF` `M73.5 1L.8 32.7 28.6 40z`, mid `#4F93E8` `M73.5 1L28.6 40l14.1 19.5z`, dark `#1F56BD` `M28.6 40l8.1 28.5 6-9z`. Traced from a PNG; swap in the master file if available.
- **Radii:** pill 34, card 24 (app cards 32), tile 20, button 14.
- **Voice (decided in v3):** first person singular. "I will reply within [1–2 days]", "email me", "see my work". Never "we/us/our". Headings lowercase. Currency written `₹ 25,000` (symbol, space, number). Unknown facts are `[bracketed placeholders]`. No invented statistics.

## 3. FROSTED GLASS SYSTEM (applied to every page)

- **Page background:** full-height sky gradient `#4A85E0` top, `#6FA6EE`, `#A9D1F7`, `#CFE4FA` bottom. (Brand book hero gradient is unchanged.)
- **Glass surface:** `background: linear-gradient(160deg, rgba(255,255,255,.62), rgba(255,255,255,.34)); border: 1px solid rgba(255,255,255,.65); backdrop-filter: blur(40px) saturate(1.8); box-shadow: inset 0 1px 0 rgba(255,255,255,.85), 0 12px 40px rgba(20,60,140,.18);` Sidebars and nav use a lighter fill (about .34).
- **Depth behind glass:** four blurred colour orbs (white, high sky, open sky at low opacity, one faint sun glow), blur 70px, plus decorative white rings. Edge vignette: radial navy fade `rgba(12,27,58,.18)` at the edges.
- **Solid on purpose:** primary buttons (night, 2 px white edge), status chips for owner / now / paid, and the sun-yellow accent for due or overdue items.
- **Active nav item:** glossy white drop with inset blue glow (see the `.nav .it.on` rule in `BuiltServices.dc.html`, canonical).
- **Charts:** inline SVG only, no libraries: area chart (deep sky line, gradient fill, sun end dot), rounded bar chart (last bar deep sky), donut with rounded segments, sparklines in stat tiles, funnel bars, progress ring. All chart shapes are sample data and labelled "sample shape, connect data to fill".

Exact CSS for every component lives in the page sources (`design-source/*.dc.html`). Extracted tokens are in `tokens.css`.

---

## 4. PAGE INVENTORY (44 artboards) AND ROUTES

File names starting with `Built` are historical ("built" meant "designed in glass"). Overview boards (Main, Public, Convert, Errors, Studio) are **state maps**, not pages: they list every empty, loading, error and permission state to implement.

### Public site (1440 wide, fluid)
| Source file | Route | Notes |
|---|---|---|
| BuiltHome | `/` | sky hero with orbit of floating tiles, one script line, what I do, how it works |
| BuiltWork | `/work` | project cards, testimonials (all placeholder) |
| WorkDetail | `/work/[slug]` | case study: brief, process, result, next project |
| BuiltServices | `/services` | websites, brand identity, business tools, monthly care, price chips `from ₹ [price]` |
| BuiltAbout | `/about` | polaroid, one script line ("about me"), FAQ accordion, contact call to action |
| Contact | `/contact` | form plus "or reach me here" |
| Privacy, Terms | `/privacy`, `/terms` | plain-words legal, bracketed placeholders |

### Convert
| Source file | Route / state |
|---|---|
| BuiltStart | `/start` project brief form (name, email, business, city and country, need chips, budget chips, message) |
| StartSent | `/start/sent` |
| StartFailed | brief send failed state (answers saved on page, retry or email me) |
| Quote | `/quote/[ref]` quote review, accept and pay `₹ 25,000` |
| QuoteExpired | quote expired state |
| BuiltCheckout | `/checkout/[ref]` pay summary (₹ 25,000 website deposit) |
| CheckoutDeclined, CheckoutTimeout | payment failure states |
| BuiltThanks | `/thanks` deposit received, receipt, next steps |
| Convert | state map |

### Client portal
ClientLogin `/client/login` (email plus project code, magic link), ClientLoginSent, ClientProgress `/client/[project]` (journey line brief, design, build, review, launch; waiting on you; milestones; latest update), ClientDeliverables `/client/[project]/deliverables`.

### Studio (owner) desktop, 1440
Login `/studio/login` and LoginError; BuiltMain = CRM `/studio`; BuiltAms `/studio/ams`; BuiltAdmin `/studio/admin`; Cms `/studio/cms`; ColdMail `/studio/cold-mail`; Revenue `/studio/revenue`; FollowUps `/studio/follow-ups`; Goals `/studio/goals`; Studio = state map.

### Studio mobile, 390 wide
BuiltMainM, BuiltAmsM, BuiltAdminM. Glass top bar, floating glass tab bar (crm, ams, admin, more), graphs first, stacked cards, no wide tables. These are the same routes as desktop, responsive.

### System
E404, E500, E502, E503 (maintenance), EOffline; Errors = state map. Privacy and Terms listed above.

### Not designed yet (build from tokens or leave stubbed)
care plans page, 3-d secure screen, receipt page, work empty / loading / failed states, link states, cookie note, **mobile versions of every public page**, business cards, social avatars, email signature, hobbies and apps sections, photography direction.

---

## 5. CONSISTENCY FIXES DONE IN v3

- Removed "Aakash Mehra" placeholder (reference-site owner) from the checkout card.
- Voice unified to "I" (about 30 strings).
- Currency unified to `₹ 25,000` (was "inr 25,000" on 7 pages).
- About page had 3 script lines; now 1 ("about me", white). Caption and closing line are Manrope 800.
- Overview boards: status chips synced with pages that now exist; journey map gained the client portal row and goals.
- Frame heights now match page content (Home, About, Services, Work, Thanks, Cms were wrong); mobile frames share one height.
- Studio buttons no longer underlined; CRM and AMS donut legends fixed on desktop; Contact no longer highlights "about"; stray `%s` CSS removed from 28 pages.

**Still open from the design review:**
- Footer: every page ends with a lone "yats" logo. Decision pending: (a) remove, or (b) slim glass footer on public pages (logo, 4 nav links, contact placeholder, privacy and terms links). Default for the build: **(b)**. Studio and client pages keep logo only.
- About headline is sentence case (brand rule says lowercase headings). Left as is; confirm.
- Work and Privacy headlines are navy where Home and Services use white. Confirm whether to harmonise.
- Fonts did not load in the preview used for the audit (script lines looked serif there). Check Manrope and Caveat in a real browser. The original PDF of the board has the real fonts and is the best visual reference.

---

## 6. PRD (what to build)

**Goal:** one site that gets small-business clients to send a brief, accept a quote and pay a deposit, plus a private studio that runs the work after that.

**Users:** (1) visitor / prospect, (2) client (has a project), (3) owner (Yatin). Single owner at first; collaborator and viewer roles exist as chips in admin (future).

**Success measures** (set real numbers later, none invented): briefs sent, brief-to-quote rate, quote-to-deposit rate, time from brief to first reply.

### Phase 1: MVP
- Public pages: home, work, work detail, services, about, contact, privacy, terms, error pages.
- Brief form (`/start`): validates, saves a **lead**, emails the owner and a copy to the sender. Failure state keeps answers.
- Quote page `/quote/[ref]`: shows line items, deposit due, expiry. Accept and pay opens Razorpay checkout. Expired quotes show the expired state.
- Payment: Razorpay order, signed webhook marks invoice **paid**, receipt email, `/thanks`. Declined and timeout states.
- Studio login (owner only). CRM (pipeline: lead, contacted, proposal, won; follow-ups list). AMS (client accounts, milestones, invoices). Revenue tracker.

### Phase 2
Client portal (magic link, progress, deliverables, waiting-on-you). CMS (pages, work entries, publish and draft). Follow-up manager. Goals. Admin panel (module status, site visits, activity, users and roles).

### Phase 3
Cold mail (campaigns, sent vs replied, funnel, templates, human approval before every send). AI mailer assistant (drafts only; owner approves). Admin analytics.

### Non-goals (for now)
Multi-tenant SaaS, public sign-up, subscriptions billing (monthly care is invoiced manually at first), native apps, Hindi or other languages, custom card form on our own server.

### Core content rules
All studio copy and sample data are placeholders in `[brackets]` except the three real projects: DR Telecommunication (inventory and POS), Bharat Money Book (ledger app, retainer), Crumb and Confetti (cafe reservation template).

---

## 7. TRD (how to build it)

### Stack (decided; costs checked Nov 2026, verify before relying)
| Need | Choice | Notes |
|---|---|---|
| App | **Next.js (App Router) + TypeScript**, one repo, route groups `(public)`, `(client)`, `(studio)` | server-rendered for SEO; server actions and route handlers for the API |
| Styling | Tailwind CSS v4 with tokens in `@theme`, plus a small hand-built component kit | no UI kit; the glass look is custom |
| Fonts | `next/font/google`: Manrope 400/600/800, Caveat 600 | |
| Charts | inline SVG React components | no chart library |
| Hosting | **Vercel Hobby** (free) | confirm Hobby terms allow commercial use; fallback Railway Hobby $5/mo or Vercel Pro |
| Database | **Neon Postgres** free (1 GB, scale-to-zero, no card) | keep standard Postgres so the host can move |
| ORM | Drizzle (or Prisma) with migrations | |
| Studio auth | email + password, session cookie, owner role (Auth.js or Better Auth) | |
| Client auth | magic link by email, tied to project code | single-use, expiring token |
| Payments | **Razorpay** Orders API + Standard Checkout (hosted popup) + signed webhook | see payments notes |
| Email (transactional) | **Resend** (free: 3,000/month, 100/day, 3 domains) | receipts, quotes, magic links, reminders. Nodemailer not needed |
| Email (cold mail) | **separate** mailbox and domain, not Resend | Resend is for transactional mail; human approval on every send |
| AI | Gemini free tier or Groq behind one `generateText()` function | free-tier limits change; free tiers may use inputs to improve products, so send only non-sensitive text; drafts only |
| Files | Cloudflare R2 (deliverables) | limits not checked |
| Jobs | scheduled endpoint (Vercel cron limits not verified; GitHub Actions schedule as fallback) | follow-up reminders |
| Errors | Sentry free tier | limits not checked |

**Running cost:** about ₹0 to start (domain extra). If Hobby is not allowed: about $5/month on Railway. Razorpay: 2% platform fee on cards, UPI, netbanking plus 18% GST on the fee (about 2.36%); no setup or annual fee; settlement about T+2. A ₹25,000 deposit costs about ₹590 in fees. A 0% new-merchant offer may apply (confirm on Razorpay's site).

### Payments notes
- A custom card-entry form (the water-card design) would put raw card numbers on our server and needs heavy card-security compliance. **Do not build that.** Use Razorpay Standard Checkout themed in yats colours. The checkout page in the renders becomes the **pay summary page** that opens the popup.
- Flow: server creates a Razorpay order for an invoice → client opens checkout → on success the client is sent to `/thanks`, **but the invoice is marked paid only by the verified webhook** (HMAC signature check, idempotent by payment id).
- Hooks kept from earlier work: `window.yatsPay(details)` on the page and `onPay` on the component were the only processor hooks in the prototype. In the Next.js build this becomes `lib/payments.ts` (`createOrder`, `openCheckout`, `verifyWebhook`).

### Architecture
```
app/
  (public)/ page.tsx, work/, work/[slug]/, services/, about/, contact/, privacy/, terms/, start/, start/sent/, quote/[ref]/, checkout/[ref]/, thanks/
  (client)/ client/login/, client/[project]/, client/[project]/deliverables/
  (studio)/ studio/login/, studio/ (crm), ams/, admin/, cms/, cold-mail/, revenue/, follow-ups/, goals/
  api/ webhooks/razorpay/, brief/, auth/...
components/ ui/ (GlassCard, Pill, Button, Chip, Sidebar, TabBar, StatTile), charts/ (Area, Bars, Donut, Spark, Funnel, Ring), site/ (Nav, Footer, Hero orbit), studio/
lib/ db/, mail/, payments.ts, ai.ts, auth.ts, mock/ (typed sample data)
```

### Data model (tables)
`users` (owner, collaborator, viewer) · `sessions` · `magic_links` · `leads` (name, email, business, city, country, need, budget_range, message, source, stage, created_at) · `lead_events` · `clients` · `projects` (client_id, name, type, stage, launch_date) · `milestones` (project_id, title, status, due) · `quotes` (ref, lead_id/client_id, line_items, deposit_amount, valid_until, status) · `invoices` (ref, client_id, project_id, label, amount, status: draft, sent, deposit due, paid, not sent) · `payments` (invoice_id, razorpay_order_id, razorpay_payment_id, status, raw_event) · `deliverables` (project_id, kind, status, file_key) · `content_entries` (kind: page, work, case study; slug, status, body) · `campaigns` (name, audience, status) · `campaign_sends` (campaign_id, recipient, sent_at, replied_at, bounced) · `follow_ups` (lead/client, next_step, due, status) · `goals` · `activity_log`.

Pipeline stages: lead, contacted, proposal, won. Project journey: brief, design, build, review, launch. Invoice milestones: deposit (50%), milestone 2, final.

### Key flows
1. **Brief → lead:** `/start` POST → validate → insert `leads` → Resend email to owner and sender copy → `/start/sent`. On failure keep the form state and show the failed state.
2. **Quote → deposit:** owner builds a quote in the studio → emails link `/quote/[ref]` → client accepts → invoice created → Razorpay order → checkout → webhook verifies and marks paid → receipt email → CRM stage becomes won, AMS client account created.
3. **Client login:** email + project code → single-use magic link (expiring) → session cookie.

### Security basics
Hosted checkout only, no card data stored. Verify Razorpay webhook signatures. Hash passwords (argon2 or bcrypt). Rate-limit login, brief and magic-link endpoints. Validate every input server-side. CSRF protection on mutations. Secrets only in environment variables. Magic links single-use and short-lived. India DPDP Act: privacy page must state what is collected and why; honour removal requests.

### Environment variables (names only)
`DATABASE_URL`, `AUTH_SECRET`, `RESEND_API_KEY`, `MAIL_FROM`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `AI_PROVIDER`, `AI_API_KEY`, `R2_*`, `SENTRY_DSN`, `NEXT_PUBLIC_SITE_URL`.

---

## 8. DECISIONS AND ASSUMPTIONS (confirm any you disagree with)

Decided: Next.js single app; Vercel Hobby + Neon; Razorpay hosted checkout; Resend for transactional mail only; free AI behind one interface, drafts only; frontend first with mock data.

Assumed (Yatin did not answer yet):
- Quote is built in the studio and emailed as a link (not typed by hand in email).
- Cold mail is Phase 3.
- GST lines on invoices are an optional toggle, off by default. Unknown whether Yatin is GST-registered or has finished Razorpay KYC (needs business PAN and bank account).
- Public footer: slim glass footer (see section 5).
- AMS means "account management system" (client accounts, projects, milestones, invoices).

---

## 9. FRONTEND-FIRST PLAN

Build every page as real routes with **typed mock data** in `lib/mock/`, shaped exactly like the future tables so the backend can replace the mocks without touching components. No database, no auth, no payments, no email in this step. Forms validate client-side and show the success and failure states from the renders. Payment button calls a stub in `lib/payments.ts`.

Slices, in order (each should run on its own):
1. Foundation: tokens, fonts, glass utilities, background orbs, Nav, Footer, Button, Chip, Pill, GlassCard.
2. Public site: home, work, work detail, services, about, contact, privacy, terms, error and offline pages.
3. Convert: start (with states), quote (with expired state), checkout summary (declined, timeout), thanks.
4. Client portal: login, link sent, progress, deliverables.
5. Studio shell: sidebar, top bar, mobile tab bar, then CRM, AMS, admin.
6. Studio tools: CMS, cold mail, revenue, follow-ups, goals, login states.
7. Mobile pass for public pages (not designed: derive from tokens, 390 wide, floating pill nav collapses to a glass top bar with a menu, as on the studio mobile screens).

Then: backend phase 1, backend phase 2, backend phase 3 (prompts to be written after the frontend is accepted).

---

## 10. ZIP CONTENTS

- `CONTEXT.md` (this file), `PROMPT-frontend.md` (the ChatGPT prompt), `tokens.css`
- `design-source/`: the 44 `.dc.html` artboards plus `canvas.json` (layout) and `_runtime/`. To view: run `python3 -m http.server` in that folder and open a file. The artboards use a small custom runtime; treat each as HTML plus CSS (`<helmet><style>` holds the CSS, the markup is in `<x-dc>`).
- `brand-book/`: 13-slide deck source.
- `checkout/`: earlier standalone checkout prototype and a patch file for the user's Liquid Checkout component.
- `navbar/`: patch file for the user's Liquid Navbar component.
- `previous-context/`: v1 and v2 context files.
- Not included: the source of the user's Liquid Checkout and Liquid Navbar components (pasted into chat earlier, never saved) and the 19 MB source-uploads folder (original logo sheets, reference screenshots).
