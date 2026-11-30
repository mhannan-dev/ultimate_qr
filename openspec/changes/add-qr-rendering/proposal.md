# Proposal: add-qr-rendering

## Why

A payload string is not yet a QR code people can print. Users need styled codes (colours, dot and corner shapes, a logo) and reliable PNG/SVG files — all generated on their own device so logos and payloads never leave it. Rendering must also protect scannability by default (quiet zone, error correction with logos).

## What Changes

- Add a rendering layer in `packages/qr`: a pure options model (`RenderOptions`) and a browser adapter (`render.browser.ts`) wrapping `qr-code-styling`.
- Support foreground/background colours, dot styles, corner-square and corner-dot styles, and named style presets.
- Support a locally loaded logo (PNG, JPEG, WebP, SVG; ≤ 2 MB) with automatic error-correction level H.
- Enforce a quiet zone of at least 4 modules on every output.
- Export PNG (selectable size) and SVG, with privacy-safe file names.
- Guarantee deterministic output for identical input.
- Add React components `QrPreview` and `DownloadButtons` in `apps/web` (used later by tool pages) and a test-only render page for E2E tests.

Out of scope: guideline hints (change 4), tool page forms (change 5), PDF/EPS export, gradients, frames/call-to-action labels (candidate Phase 2 changes).

## Capabilities

### New Capabilities
- `qr-rendering`: Turning a payload plus style options into a scannable QR image on the user's device, with PNG and SVG export.

### Modified Capabilities
None.

## Impact

- New runtime dependency: `qr-code-styling` (loaded only inside tool islands, never on static pages).
- New code: `packages/qr/src/render/*`, `apps/web/src/components/qr/*`, `apps/web/src/pages/test/render.astro` (built only for tests).
- Bundle budget: the generator island (including `qr-code-styling`) ≤ 60 KB gzip.

## Definition of Done

- All tasks ticked; unit tests for option mapping, E2E tests that render, download and decode PNG and SVG for every style preset and for a logo case.
- Test-only page is absent from the production build output.
- Generator island bundle ≤ 60 KB gzip (reported in CI).
- `openspec validate add-qr-rendering --strict` passes; change archived.
