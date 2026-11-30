# Design: add-quality-gates

## Context

Earlier changes already added per-feature tests (encoder units, per-type decode on fixture pages, bulk decode). This change turns them into an exhaustive, registry-driven matrix and adds site-wide gates.

## Goals / Non-Goals

**Goals:** gates that cannot be bypassed by forgetting a test; CI ≤ 15 min.

**Non-Goals:** visual regression, real-device lab.

## Decisions

1. **Registry-driven matrix.** Decode tests iterate `Object.keys(encoders)` × `PRESETS`; each type needs a fixture in `e2e/fixtures/payloads.ts`, and a test asserts the fixture keys equal the registry keys — so a new type cannot ship untested.
2. **Decoder: `@zxing/library` in Node** for PNG (via `pngjs`) and SVG (rasterised with `@resvg/resvg-js`), independent of the browser renderer. Using a different decoder than the browser libraries avoids "same bug on both sides".
3. **Browser split:** full matrix on Chromium (sharded 3×); one preset per type on Firefox and WebKit.
4. **Lighthouse CI** with `@lhci/cli` against `astro preview` of the production build, 3 runs median, `assertions` in `lighthouserc.json`. INP cannot be measured in lab; TBT < 200 ms is the lab proxy, and real INP is monitored via Cloudflare Web Analytics Web Vitals.
5. **Link check:** `linkinator` over `dist/` for internal links (blocking). External: scheduled workflow with `lychee`, opening an issue on failure.
6. **Network allowlist:** Playwright `page.on('request')` collector; allowlist = own origin + `static.cloudflareinsights.com` + `cloudflareinsights.com`. In E2E builds the beacon is disabled, so the effective allowlist is own origin only.
7. **OpenSpec in CI:** `npx @fission-ai/openspec@<pinned> validate --all --strict --no-interactive`.

## Risks / Trade-offs

- [Lighthouse variance causes flaky failures] → median of 3 runs; budgets apply to the median.
- [Matrix growth with new types/presets] → sharding; matrix size is visible in CI summary.
