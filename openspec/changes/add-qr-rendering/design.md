# Design: add-qr-rendering

## Context

Encoders exist (`add-qr-encoding-core`). `packages/qr` must stay DOM-free except `*.browser.ts` adapters. `qr-code-styling` needs a DOM/canvas in the browser.

## Goals / Non-Goals

**Goals:**
- Keep everything testable without a browser except the thin adapter.
- Keep the library out of static pages: loaded only by tool islands (`client:visible`).

**Non-Goals:** frames, gradients, PDF/EPS, batch rendering (the bulk worker reuses the adapter in change 8).

## Decisions

1. **Split pure model from adapter.** `render/options.ts` (pure): `RenderOptions` type, defaults, presets, clamping (margin ≥ 4 modules, size 256–4096), mapping to library options. `render/render.browser.ts`: instantiates `qr-code-styling`, returns `Blob`/SVG string. Unit tests cover the pure part; Playwright covers the adapter.
2. **Quiet zone in modules, not pixels.** `qr-code-styling` takes `margin` in pixels; the adapter computes the module count for the payload/ECL first, then sets `margin = 4 × modulePixelSize` (or more). Alternative (fixed pixel margin) rejected: it breaks the 4-module rule for dense codes at small sizes.
3. **Determinism of SVG.** `qr-code-styling` generates element ids with an instance counter. The adapter post-processes the SVG string to rename ids to stable values (`qr-clip-0…n`) so identical input gives identical bytes.
4. **Logo handling.** Read via `URL.createObjectURL` (revoked on removal) for preview; converted to a data URI only for SVG export. SVG logos are rasterised through an `<img>` element, which does not execute scripts in the logo. `hideBackgroundDots: true`, `imageSize` default 0.3 (the guideline engine measures actual area).
5. **Automatic level H with logo** is UI state: adding a logo sets `ecl = 'H'` once; a later manual change wins. The guideline engine (change 4) flags a non-H level with a logo as an error. Alternative (lock to H) rejected: some users knowingly trade recovery for lower density.
6. **Preview scheduling.** Input state updates synchronously; rendering is debounced (~120 ms) and run via `requestIdleCallback`/`setTimeout` so typing never waits for canvas work (INP).
7. **Test-only page** `apps/web/src/pages/test/render.astro` is emitted only when `PUBLIC_E2E=1` (via `getStaticPaths`/conditional route) and carries `noindex`; the production build is checked not to contain it.

## Risks / Trade-offs

- [Library upgrade changes SVG output] → snapshot tests on normalised SVG for each preset; upgrades reviewed via snapshot diff.
- [Canvas anti-aliasing differs between engines] → PNG determinism is only required within one engine; decode tests run on Chromium, Firefox and WebKit.
- [Large PNG (4096 px) memory on low-end phones] → generate on click only, not on every preview update.
