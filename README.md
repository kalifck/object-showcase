<div align="center">
  <img src="src/app/icon.svg" width="48" height="48" alt="object-showcase logo" />
  <h1>object-showcase</h1>
  <p>
    Config-driven multi-brand physical hardware landing page engine.<br />
    Swap one typed TypeScript file and one transparent studio render — atmosphere, X-ray blueprints, telemetry curves, material swatches, and checkout mode transform instantly.
  </p>

  <p>
    <a href="https://kalifck.github.io/object-showcase/"><strong>Live Demo ↗</strong></a>
    &nbsp;·&nbsp;
    <a href="https://kalifck.github.io/object-showcase/showcase/"><strong>3-Brand Index ↗</strong></a>
    &nbsp;·&nbsp;
    <a href="#add-a-new-brand"><strong>Add a Brand</strong></a>
    &nbsp;·&nbsp;
    <a href="#local-development"><strong>Local Setup</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15-07080C?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/TypeScript-strict-07080C?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind-v4-07080C?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Charts-Zero%20Deps%20SVG-07080C?style=flat-square" alt="Zero-dependency SVG charts" />
    <img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-07080C?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages" />
  </p>
</div>

<p align="center">
  <a href="https://kalifck.github.io/object-showcase/">
    <img src="docs/screenshots/hero-kova.png" width="100%" alt="KOVA V1 flagship hero stage with monumental occluded back-type, anodized plinth reflection, and floating glass telemetry chips" />
  </a>
</p>

---

## One Engine, Three Hardware Worlds

All three storefronts share the exact same React component tree — zero hardcoded brand copy, specs, or metrics exist inside any JSX component.

| Index | Brand | Product | Ambient Canvas | X-Ray Cutaway | Blueprint Gauge | Checkout Mode | Live |
| :---: | --- | --- | --- | --- | --- | --- | :---: |
| `01` | **KOVA** | V1 Thermal Vessel (1.18L) | Frost motes | Continuous vacuum shell + lifting lid/straw | Cup-holder fit (`79` / `84 mm`) | Express COD + WhatsApp | [Open ↗](https://kalifck.github.io/object-showcase/?brand=kova) |
| `02` | **SOLEN** | Arc Kettle (0.9L PID) | Rising steam | 1200W immersion coil + lifting lid | Laminar pour footprint (`148 mm`) | Standard Bag Cart | [Open ↗](https://kalifck.github.io/object-showcase/?brand=solen) |
| `03` | **VERA** | M1 Field Speaker (28 Hz) | Harmonic waves | Solid CNC monoblock driver cutaway | 140° polar dispersion cone | Express COD + WhatsApp | [Open ↗](https://kalifck.github.io/object-showcase/?brand=vera) |

<p align="center">
  <a href="https://kalifck.github.io/object-showcase/showcase/">
    <img src="docs/screenshots/showcase-index.png" width="100%" alt="Multi-brand showcase gallery displaying KOVA, SOLEN, and VERA side-by-side with live finish swatches and config viewer buttons" />
  </a>
</p>

---

## Visual Tour

### Scroll-Pinned CAD & X-Ray Inspection Theater
Sticky elevation track (`260vh`) lifts separable lid/straw assemblies while keeping solid welded chassis intact, scrubs SVG caliper brackets and leader lines into place, and fades declarative X-ray schematics inside the shell.

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/xray-kova.png" alt="KOVA V1 X-ray inspection showing continuous vacuum gap and lifted lid and straw" />
      <br /><sub><b>KOVA V1</b> — Continuous vacuum gap & lifted lid/straw</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/xray-vera.png" alt="VERA M1 acoustic X-ray cutaway showing tweeter, woofer, battery pack, and Class-D amplifier" />
      <br /><sub><b>VERA M1</b> — Solid monoblock acoustic driver cutaway</sub>
    </td>
  </tr>
</table>

### Interactive Telemetry Lab (Zero Chart Libraries)
Custom inline `<svg>` monotone cubic Hermite curves with a live pointer/range scrubber, shaded delta area polygon, stress-environment toggle, responsive `ResizeObserver` `viewBox`, and a bespoke top-down CAD blueprint gauge.

<p align="center">
  <img src="docs/screenshots/lab-solen.png" width="100%" alt="SOLEN Arc PID stability curve comparing 93.0°C closed-loop hold against a standard relay kettle with countertop footprint gauge and floating capsule dock" />
</p>

### Mobile-First Execution
Built with `svh`/`dvh` sizing, `env(safe-area-inset-bottom)` capsule dock & drawer padding, `16px` inputs (no iOS Safari focus zoom), stacked comparison cards below `md`, and legible SVG typography across `320px–430px` viewports.

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/mobile-hero.png" width="300" alt="SOLEN Arc mobile hero with single-line brand switcher, reflection plinth, and material finish pills" />
      <br /><sub><b>Mobile Hero</b> — SOLEN Arc (390×844)</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/mobile-showcase.png" width="300" alt="Mobile showcase index with compact single-line header and KOVA V1 card" />
      <br /><sub><b>Mobile Index</b> — Multi-brand gallery (390×844)</sub>
    </td>
  </tr>
</table>

---

## Highlights & Engineering Craft

- **3-Layer Depth Sandwich Hero** — 60fps HTML5 `<canvas>` ambient physics, monumental occluded back-type (`Space Grotesk` + italic `Instrument Serif` + `JetBrains Mono`), grounded anodized plinth with dual shadow + flipped reflection, alpha-masked cursor specular sheen, and CSS-filter live colorway re-grading.
- **Swiss Architectural Chrome** — fixed SVG `feTurbulence` film grain (`mix-blend-overlay`), vertical column guide hairlines, `+` intersection crosshairs, and a live `00%–100%` scroll-depth ruler.
- **Conversion Engine** — dynamic 3-tier bundle math (`1x / 2x -15% / 3x -22%`), floating Opal-style capsule dock with animated price transitions, and a slide-over drawer supporting both **Express Cash-on-Delivery + pre-filled WhatsApp order** and **Standard Bag Cart** modes.
- **Subpath-Safe Static Export** — conditional `output: "export"` + `asset()` helper ensures every image and CSS alpha mask resolves cleanly at `/` (local/Vercel) and `/object-showcase/` (GitHub Pages).
- **Lean Codebase** — zero external chart libraries, zero `transition-all`, refactored down from `5,529` to **`3,203` non-empty lines** across `33` files in `src/`.

---

## Add a New Brand

1. Add a transparent square hero cutout to `public/brands/<id>-hero.png` (and optional `lid` / `body` / `topAccessory` slices for the X-ray theater).
2. Create `src/config/brands/<id>.config.ts` conforming to `ProductConfig` in [types.ts](src/config/types.ts), reusing shared defaults from [shared.ts](src/config/brands/shared.ts):

```ts
import type { ProductConfig } from "../types";
import { SHARED_CURRENCY, makeCheckout } from "./shared";

export const demoConfig: ProductConfig = {
  id: "demo",
  indexCode: "04",
  categoryShort: "Desk Lamp",
  ambientTheme: "frost", // "frost" | "steam" | "acoustic"
  xrayKind: "vacuum-vessel",
  product: {
    heroImageSrc: "/brands/demo-hero.png",
    heroBackType: "2700 KELVIN",
    basePrice: 129,
    currency: SHARED_CURRENCY,
    // ...copy, swatches, hotspots, telemetry curves, bundles
  },
  checkout: makeCheckout({ checkoutMode: "express_cod" }),
};
```

3. Register it in [src/config/brands/index.ts](src/config/brands/index.ts) — it automatically appears in the top switcher pill and `/showcase/`.

---

## Project Structure

```text
src/
├── app/                   # Next.js App Router (/, /showcase, layout, globals.css, icon.svg)
├── components/
│   ├── HeroStage.tsx      # 3-layer parallax stage, plinth reflection, specular sheen
│   ├── AnatomyStage.tsx   # Scroll-pinned CAD & X-ray elevation theater
│   ├── XraySchematics.tsx # Declarative internal cutaway SVGs
│   ├── ThermalChart.tsx   # Zero-dep interactive dual-curve telemetry lab
│   ├── CupHolderGauge.tsx # Top-down CAD blueprint footprint/dispersion gauge
│   ├── BenchmarkMatrix.tsx# Mobile stacked cards + desktop hairline comparison table
│   ├── BundleConfigurator.tsx
│   ├── StickyBuyBar.tsx   # Floating glass capsule dock
│   ├── ExpressOrderDrawer.tsx
│   └── ui.tsx             # Shared primitives (SectionShell, SegmentedToggle, SwatchDots, OverlayShell)
├── config/
│   ├── types.ts           # Single-source schema
│   └── brands/            # kova.config.ts, solen.config.ts, vera.config.ts, shared.ts
└── lib/                   # Pure zero-React helpers (pricing, telemetry, motion, asset)
```

---

## Local Development

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run build        # production build
```

### Static Export (GitHub Pages)

```bash
STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/object-showcase npm run build
```

Pushes to `master` automatically build and deploy to GitHub Pages via [.github/workflows/pages.yml](.github/workflows/pages.yml).

---

<p align="center">
  <sub>All hardware brands (<strong>KOVA</strong>, <strong>SOLEN</strong>, <strong>VERA</strong>) and performance curves are original fictional placeholders created for white-label showcase purposes.</sub>
</p>
