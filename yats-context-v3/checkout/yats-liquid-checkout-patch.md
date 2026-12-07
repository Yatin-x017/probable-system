# yats colours for your Liquid Checkout (your code stays as is)

Eight find-and-replace edits. Nothing else in your file changes: shader, physics, wallet layout, validation and the `onPay` hook are untouched.

Load Manrope on the host page: `https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap`

## 1. Card themes (replace the three lines inside `CARD_THEMES`)

```ts
sky:   { a: [0.31, 0.58, 0.91], b: [0.12, 0.34, 0.74], w: [0.56, 0.82, 1],    fg: "#FFFFFF", soft: "rgba(255,255,255,.78)", back: "linear-gradient(160deg,#4F93E8,#1F56BD)" },
glass: { a: [0.88, 0.93, 0.99], b: [0.73, 0.84, 0.96], w: [0.31, 0.58, 0.91], fg: "#0C1B3A", soft: "rgba(12,27,58,.64)",   back: "linear-gradient(160deg,#E0ECFC,#B9D7F5)" },
deep:  { a: [0.09, 0.25, 0.56], b: [0.047, 0.106, 0.227], w: [0.31, 0.58, 0.91], fg: "#F1F7FF", soft: "rgba(241,247,255,.7)", back: "linear-gradient(160deg,#173F8F,#0C1B3A)" },
```

## 2. Shader colours in `FRAG` (the panel water)

| find | replace |
|---|---|
| `vec3 c=vec3(0.,.14,.36)*sh;` | `vec3 c=vec3(.047,.106,.227)*sh;` |
| `vec3 bw=mix(vec3(.35,.86,1.),vec3(0.,.52,.98),` | `vec3 bw=mix(vec3(.56,.82,1.),vec3(.12,.34,.74),` |
| `vec3 lc=mix(vec3(0.,.42,.78),vec3(.1,.55,.95),uDark);` | `vec3 lc=mix(vec3(.12,.34,.74),vec3(.31,.58,.91),uDark);` |

## 3. Success tint in `CARD_FRAG` (green becomes a warm sun glow)

| find | replace |
|---|---|
| `col=mix(col,col+vec3(-.02,.06,.03),uOk);` | `col=mix(col,col+vec3(.06,.05,-.03),uOk);` |

## 4. Card logo: paper plane and "yats"

Add above `WaterCard`:

```tsx
const Plane = ({ theme }: { theme: NimbusCardTheme }) => {
  const c = theme === "glass" ? ["#8FD0FF", "#4F93E8", "#1F56BD"] : theme === "deep" ? ["#FFFFFF", "#E0ECFC", "#FFD66B"] : ["#FFFFFF", "#E0ECFC", "#8FD0FF"]
  return (
    <svg viewBox="0 0 75 70" width="100%" height="100%" aria-hidden="true">
      <path d="M73.5 1L.8 32.7 28.6 40z" fill={c[0]} />
      <path d="M73.5 1L28.6 40l14.1 19.5z" fill={c[1]} />
      <path d="M28.6 40l8.1 28.5 6-9z" fill={c[2]} />
    </svg>
  )
}
```

Replace `<span className="nc-logo"><span className="nc-cloud"><Cloud /></span>nimbus</span>` with:

```tsx
<span className="nc-logo"><span className="nc-cloud"><Plane theme={theme} /></span>yats</span>
```

Replace `Nimbus UI demo card · not a real payment card` with `yats demo card · not a real payment card`.

## 5. Glass, type and accent overrides

Add this constant above `LC_CSS`:

```ts
const YATS_CSS = `
.nimbus-pay{--p-fg:#0C1B3A;--p-soft:rgba(12,27,58,.64);--p-faint:rgba(12,27,58,.46);--p-line:rgba(12,27,58,.12);--p-tint:rgba(255,255,255,.3);--p-rim:rgba(255,255,255,.8);font-family:Manrope,ui-sans-serif,system-ui,sans-serif}
.nimbus-pay[data-tone="dark"]{--p-fg:#F1F7FF;--p-soft:rgba(241,247,255,.7);--p-faint:rgba(241,247,255,.48);--p-line:rgba(241,247,255,.14);--p-tint:rgba(12,27,58,.4)}
.lc-in{caret-color:#1F56BD}
.lc-pay:focus-visible,.lc-slot:focus-visible{outline-color:#1F56BD}
.lc-box:focus-within{box-shadow:inset 0 0 0 2px #4F93E8,0 0 0 4px rgba(79,147,232,.25)}
.lc-pay{font-weight:800;box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 0 0 1px rgba(255,255,255,.6),inset 0 -2px 6px rgba(79,147,232,.2),0 8px 20px -10px rgba(12,27,58,.5)}
.lc-amount,.lc-mname{font-weight:800;letter-spacing:-.04em}
.lc-ok-ico{background:#1F56BD}
.nc-ui,.nc-back{font-family:Manrope,ui-sans-serif,system-ui,sans-serif}
.nc-logo{font-weight:800;letter-spacing:-.04em}
.nc-cloud{width:1.2em;height:1.12em}
.nc-edge{background:#B9D7F5}
.nc-stripe{background:linear-gradient(180deg,#0C1B3A,#173F8F)}
.nc-cvc{color:#0C1B3A}
`
```

Change the end of `LC_CSS` from `` ` + CARD_CSS `` to `` ` + CARD_CSS + YATS_CSS ``.

## 6. Defaults

In `LiquidCheckout` props: `amount = 25000`, `currency = "INR"`, `locale = "en-IN"`, `merchant = "yats"`.
In `DEFAULT_CARDS`: change the labels to `yats Sky`, `yats Glass`, `yats Deep`.

## 7. Page behind it

The panel is frosted glass, so put it on the yats sky:

```css
background: linear-gradient(180deg, #2C68D2 0%, #5A9AE6 45%, #B9D7F5 80%, #F5F9FF 100%);
```

For the dark tone, use `tone="dark"` on `#0C1B3A → #173F8F`.

## 8. Payment processor

`onPay(details)` is the only place to connect a processor. Resolve to succeed, throw an `Error` to show a decline message. Raw card numbers should never pass through your own server, so swap the four inputs for your provider's hosted fields (Stripe Elements or similar) before going live.
