# Routes and states

Every route and state below is registered in `lib/page-registry.ts`.

| Group | Route | States / variants | Source |
|---|---|---|---|
| public | `/` | default, `cookie`, `old-browser` | `app/(public)/page.tsx` |
| public | `/work` | default, `empty`, `loading`, `failed` | `app/(public)/work/page.tsx` |
| public | `/work/[slug]` | `dr-telecommunication`, `bharat-money-book`, `crumb-and-confetti` | `app/(public)/work/[slug]/page.tsx` |
| public | `/services` | default | `app/(public)/services/page.tsx` |
| public | `/care-plans` | default | `app/(public)/care-plans/page.tsx` |
| public | `/about` | default | `app/(public)/about/page.tsx` |
| public | `/contact` | default, preview sent | `app/(public)/contact/page.tsx` |
| public | `/privacy`, `/terms` | default, link states | `app/(public)/privacy/page.tsx`, `terms/page.tsx` |
| convert | `/start`, `/start/sent` | default, `sent`, `failed`, `sending`, `errors` | `app/(convert)/start/page.tsx` |
| convert | `/quote/[ref]` | default, `expired` | `app/(convert)/quote/[ref]/page.tsx` |
| convert | `/checkout/[ref]` | default, `declined`, `timeout`, `processing`, `duplicate`, `empty` | `app/(convert)/checkout/[ref]/page.tsx` |
| convert | `/checkout/[ref]/secure` | 3-D Secure confirmation | `app/(convert)/checkout/[ref]/secure/page.tsx` |
| convert | `/receipt/[ref]` | default, `delayed` | `app/(convert)/receipt/[ref]/page.tsx` |
| convert | `/thanks` | deposit received | `app/(convert)/thanks/page.tsx` |
| client | `/client/login`, `/client/login/sent` | magic link form & sent confirmation | `app/(client)/client/login/` |
| client | `/client/[project]` | journey curve, waiting on you, milestones | `app/(client)/client/[project]/page.tsx` |
| client | `/client/[project]/deliverables` | deliverables grid | `app/(client)/client/[project]/deliverables/page.tsx` |
| studio | `/studio/login` | default, `wrong-password`, `session-expired` | `app/(studio)/studio/login/page.tsx` |
| studio | `/studio` | CRM + `empty`, `loading`, `failed`, `no-permission` | `app/(studio)/studio/[[...segments]]/page.tsx` |
| studio | `/studio/ams` | AMS + forced states | `app/(studio)/studio/[[...segments]]/page.tsx` |
| studio | `/studio/admin` | Admin + `pages and states` + `save-failed`, `unsynced`, `empty` | `app/(studio)/studio/[[...segments]]/page.tsx` |
| studio | `/studio/cms`, `cold-mail`, `revenue`, `follow-ups`, `goals` | module dashboards + forced states | `app/(studio)/studio/[[...segments]]/page.tsx` |
| studio | `/preview/[id]` | owner-only desktop/mobile iframe preview | `app/(studio)/preview/[id]/page.tsx` |
| system | `/400`, `/401`, `/403`, `/404`, `/408`, `/410`, `/429`, `/500`, `/502`, `/503`, `/504`, `/offline` | status views + `script-failed`, `payment-service-down` | `components/site/error-page.tsx` |
