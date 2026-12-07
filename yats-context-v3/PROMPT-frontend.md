# Prompt for ChatGPT: build the yats frontend (step 1 of 3)

Attach before sending: `CONTEXT.md`, `tokens.css`, the `design-source/` folder (or the zip), and the PDF of the render board (it has the real fonts, so use it as the visual reference).

---

You are a senior front-end engineer. Build the **frontend only** of "yats", a freelance web and brand design site plus a private studio app, from finished design renders. Read `CONTEXT.md` fully first. It is the source of truth for brand rules, routes, data shapes and decisions. Do not build a backend in this step.

## Inputs
- `design-source/*.dc.html`: 44 finished artboards. Each file is HTML plus CSS (CSS is inside `<helmet><style>`, markup is inside `<x-dc>`). Treat them as visual specs. Copy exact values (sizes, colours, radii, shadows, copy) from them. Do not try to run their custom runtime.
- `tokens.css`: extracted design tokens.
- The PDF: visual reference with correct fonts.
- `CONTEXT.md` section 4 maps every file to a route.

## Stack (fixed)
Next.js App Router, TypeScript (strict), Tailwind CSS v4 with the tokens in `@theme`, `next/font/google` for Manrope (400, 600, 800) and Caveat (600). No UI kit, no chart library: all charts are inline SVG React components. One repo, route groups `(public)`, `(client)`, `(studio)`.

## Scope of this step
- Build **every route in CONTEXT.md section 4** as real pages, plus the state variants listed in the state maps (empty, loading, error, expired, declined, timeout, session expired, no permission, offline).
- All data comes from typed mock data in `lib/mock/`. Shape each type like the future database tables in CONTEXT.md section 7, so a backend can replace the mocks without touching components.
- Forms validate on the client and show the success and failure states from the renders. The brief form keeps answers on failure.
- The pay button calls a stub in `lib/payments.ts` (`createOrder`, `openCheckout`) that only logs and navigates. Do **not** build a card form that collects card numbers. The checkout page is a pay summary that will later open Razorpay's hosted popup.
- No database, auth, email, payments, AI or file storage in this step. Leave clearly marked `// TODO(backend)` comments where they will plug in.

## Fidelity rules
1. Match the renders pixel-close at 1440 px, and at 390 px for the three studio mobile screens.
2. Headings lowercase, tracked -0.04em. Body sentence case. Manrope 400, 600, 800 only, never more than two weights in one block.
3. **One** Caveat script line per page. One sun-yellow accent per layout.
4. Copy voice is first person singular ("I will reply within [1–2 days]"). Never "we/us/our". Currency is `₹ 25,000`. Unknown facts stay as `[bracketed placeholders]`. Do not invent statistics, names, clients or quotes.
5. Real projects allowed in sample data: DR Telecommunication, Bharat Money Book, Crumb and Confetti. Everything else is a placeholder.
6. Glass: use the shared `glass` utility from `tokens.css`. Add the background orbs, rings and vignette from the renders. Primary buttons, owner / now / paid chips and the sun accent stay solid.
7. Charts show sample shapes and the caption "sample shape, connect data to fill".
8. Public footer: slim glass footer (logo, four nav links, contact placeholder, privacy and terms links). Studio and client pages keep the logo only.
9. Nav: floating pill with the active drop, exactly as in `BuiltServices.dc.html`. Public pages that have no matching item (contact, privacy, terms, errors) highlight nothing.
10. Not designed yet: **mobile versions of the public pages**, care plans, 3-d secure, receipt. Derive mobile from the tokens and the studio mobile screens: 390 px, glass top bar with menu, stacked cards, floating tab bar only in the studio. For care plans, 3-d secure and receipt, build simple stubs in the same style and mark them `// DESIGN-GAP`.

## Accessibility and quality
Semantic HTML (real `<button>`, `<a>`, `<label>`), visible focus states, text contrast at least 4.5:1, `aria-label` on icon-only buttons, SVG charts with `role="img"` and an `aria-label`. Respect `prefers-reduced-motion`. Limit `backdrop-filter` to surfaces that need it so scrolling stays smooth. Server components by default; client components only where state is needed. `next/image` for images; no external network calls except Google Fonts through `next/font`.

## Deliver in slices
Work in this order and stop after each slice with the full file contents and run instructions, so I can check it before you continue:

1. **Foundation:** tokens in `@theme`, fonts, glass utilities, background orbs, `Nav`, `Footer`, `Button`, `Chip`, `Pill`, `GlassCard`, `StatTile`.
2. **Public site:** home, work, work detail, services, about, contact, privacy, terms, 404, 500, 502, 503, offline.
3. **Convert:** start (default, field errors, sending, sent, failed), quote (review, expired), checkout summary (default, declined, timeout), thanks.
4. **Client portal:** login (default, link sent), progress, deliverables.
5. **Studio shell and core:** sidebar, top bar, mobile tab bar, then CRM, AMS, admin (desktop and mobile).
6. **Studio tools:** CMS, cold mail, revenue, follow-ups, goals, studio login and wrong-password.
7. **Mobile pass** for public pages.

Before slice 1, reply with: the folder tree you will create, the component list, any rule above you think is wrong or any design that contradicts another, and nothing else. Wait for my "go".

## Definition of done for each slice
- `npm run build` and `npm run lint` pass with no TypeScript errors.
- Every page in the slice renders at 1440 px and 390 px without horizontal scroll.
- Side by side with the render, spacing, type, glass and colour match.
- A short checklist at the end listing which fidelity rules you verified and any deviations.

## Do not
Add libraries not listed above, build backend features, change copy or brand rules, add emoji, add a second script line to a page, use raw card inputs, or silently skip a state. If something is ambiguous, ask once, then pick the simplest option and note it.
