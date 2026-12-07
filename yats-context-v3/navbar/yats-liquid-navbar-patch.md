# yats colours for your Liquid Navbar "Waterline" (your code stays as is)

Seven find-and-replace edits. The shader, physics, droplets, ripples and tap scenes are untouched.

## 1. Glass and type (inside `NIMBUS_CSS`)

| find | replace |
|---|---|
| `--n-tint:rgba(255,255,255,.14);--n-fg:#0B132B;--n-fg-soft:rgba(11,19,43,.6);` | `--n-tint:rgba(255,255,255,.3);--n-fg:#0C1B3A;--n-fg-soft:rgba(12,27,58,.72);` |
| `--n-tint:rgba(10,18,40,.26);--n-fg:#F1F7FF;` | `--n-tint:rgba(12,27,58,.4);--n-fg:#F1F7FF;` |
| `outline:2px solid #00A2FF` | `outline:2px solid #1F56BD` |
| `inset 0 -2px 6px rgba(0,162,255,.22)` (CSS drop fallback) | `inset 0 -2px 6px rgba(79,147,232,.38)` |
| `font-family:ui-sans-serif,-apple-system,"SF Pro Text","Segoe UI",system-ui,sans-serif` (first one, `.nimbus-nav`) | `font-family:Manrope,ui-sans-serif,system-ui,sans-serif` |

Load Manrope on the host page: `https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap`

## 2. Water colours in `FRAG`

| find | replace |
|---|---|
| `vec3 c=vec3(0.,.14,.36)*sh;` | `vec3 c=vec3(.047,.106,.227)*sh;` |
| `vec3 lc=mix(vec3(0.,.42,.78),vec3(.1,.55,.95),uDark);` | `vec3 lc=mix(vec3(.12,.34,.74),vec3(.31,.58,.91),uDark);` |

## 3. yats items and plane scene

Replace `DEFAULT_ITEMS` with:

```tsx
const DEFAULT_ITEMS: LiquidNavItem[] = [
  { label: "Home", icon: NimbusIcons.home, fx: "glow" },
  { label: "Work", icon: NimbusIcons.globe, fx: "spin" },
  { label: "Services", icon: NimbusIcons.plane, fx: "plane" },
  { label: "About", icon: NimbusIcons.user, fx: "wave" },
]
```

Page behind it: `linear-gradient(180deg, #2C68D2 0%, #5A9AE6 45%, #B9D7F5 80%, #F5F9FF 100%)`. Use `tone="light"` on the sky and `tone="dark"` on Night.

On the design canvas the nav is a static render of this look, because artboards can't run WebGL. The live behaviour comes from your component.
