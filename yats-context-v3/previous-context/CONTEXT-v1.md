# yats: full project context

Paste this file (or the zip) into a new chat to continue the work.

## What this is
Brand, payment interface and website renders for **yats**, a freelance web and brand design practice for small businesses. The uploaded project was called Skyfolio, but the logo sheets use "yats", so everything is titled yats. Aakash Mehra's site (screenshots in `source-uploads/references/`) was used only as a layout and feel reference: floating pill nav, sky hero, glass tiles, script accent, section order. None of his clients, quotes or photos were copied.

## Brand rules (from the uploaded paper-plane logo sheets)
- Logo: paper plane plus lowercase "yats" wordmark. Variants: primary, stacked, app icon, reversed, one colour, on the sky (keel turns gold). Clear space x on every side; under 20 px use the solid version.
- Colours: Night #0C1B3A, Deep sky #1F56BD, Open sky #4F93E8, High sky #8FD0FF, Mist #E0ECFC, Sun #FFD66B (one accent per layout). Sky gradient #7AB8F7 to #1F56BD, top to bottom. Hero gradient used on pages: #2C68D2, #4F8FE6, #B9D7F5, #F5F9FF.
- Type: Manrope (400, 600, 800). Names and headings lowercase, tracked -4%. Body in sentence case. Never more than two weights in one block. Added from the home-hero render: Caveat 600, one script line per page.
- Plane SVG (viewBox 0 0 75 70): light #8FD0FF `M73.5 1L.8 32.7 28.6 40z`, mid #4F93E8 `M73.5 1L28.6 40l14.1 19.5z`, dark #1F56BD `M28.6 40l8.1 28.5 6-9z`. Traced from the PNG; swap in the master file if you have one.
- Glass: fill rgba(255,255,255,.22 to .74), border 1px rgba(255,255,255,.6), blur 14 to 18px, saturate 1.2 to 1.6. Radii: pill 34, card 24, tile 20, button 14.

## What is in this zip
1. `brand-book/`: 13-slide deck source (deck.json, deck.css, slides/*.html): cover, idea, voice, logo, variations, logo misuse, colour, type, glass and shape, components, space and motion, tokens, in use. Logo-misuse and motion slides are my proposals.
2. `checkout/yats-checkout.html`: self-contained yats-themed checkout page (CSS water, card formatting, brand detection, Luhn and expiry checks, CVC flip, processing and paid states, dusk toggle). A lightweight re-creation, not the WebGL original. Processing and paid states were fixed for contrast and clarity. Demo values are invented (INR 25,000 website deposit).
3. `checkout/yats-liquid-checkout-patch.md`: eight find-and-replace edits that recolour the user's exact Nimbus "Tidepool" Liquid Checkout component with the yats palette and logo.
4. `website-renders/`: design-canvas project (canvas.json plus Main, Work and About .dc.html): three fluid 1440 px page renders. Home (hero, what I do, how it works), Work (project cards, testimonials), About and contact (polaroid, FAQ, call to action). All copy in [brackets] is placeholder. The nav is a static render of the liquid-glass pill with an active drop under the current page.
5. `navbar/yats-liquid-navbar-patch.md`: seven find-and-replace edits that recolour the user's exact "Waterline" Liquid Navbar component with the yats palette, Manrope and yats items.
6. `source-uploads/`: the original logo-direction zip (paper plane, gull, and other directions), the original Skyfolio renders project zip, and all reference screenshots and the Liquid Glass Navbar screen recording.

## Not included
- The full source of the user's Liquid Checkout and Liquid Navbar components (they were pasted into chat, not saved as files). Re-paste them to apply the patches.

## Open items
- Full pages using the complete original component code with the patches applied (not done).
- Not yet designed: mobile versions of the pages, hobbies and apps sections, business cards, social avatars, email signature, photography direction, admin CRM styling.
- Payment: `window.yatsPay(details)` on the page and `onPay` on the component are the only processor hooks. Use hosted fields rather than raw card numbers on your own server.
- The canvas pages can't run WebGL, so liquid motion lives only in the user's components.
