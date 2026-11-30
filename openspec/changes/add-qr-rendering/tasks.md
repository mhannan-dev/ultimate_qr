# Tasks: add-qr-rendering

## 1. Pure options model

- [ ] 1.1 Add `RenderOptions`, defaults and presets (`classic`, `rounded`, `dots`, `classy`) in `packages/qr/src/render/options.ts`; verify unit tests for defaults and preset values
- [ ] 1.2 Implement clamping (margin ≥ 4 modules, PNG size 256–4096, hex colour validation) with unit tests; verify `pnpm --filter @freelyqr/qr test`
- [ ] 1.3 Implement privacy-safe file-name builder `qr-<type>-<yyyy-mm-dd>.<ext>` with a test proving payload text never appears in the name

## 2. Browser adapter

- [ ] 2.1 Add `qr-code-styling` dependency and `render.browser.ts` returning SVG string and PNG `Blob`; compute module count and pixel margin; verify via the E2E page in 3.2
- [ ] 2.2 Normalise SVG element ids for determinism; verify a unit test on a fixture SVG and an E2E test rendering twice yields identical strings
- [ ] 2.3 Implement logo loading (type/size checks, object URL lifecycle, data-URI embedding for SVG); verify unit tests for type/size rejection

## 3. UI components and test page

- [ ] 3.1 Add `QrPreview` (debounced render, accessible label by type) and `DownloadButtons` (PNG size select, SVG) React components; verify with a Vitest + Testing Library test for label text and debounce
- [ ] 3.2 Add test-only `/test/render/` page driven by query parameters, built only with `PUBLIC_E2E=1` and marked `noindex`; verify the production build contains no `test/` directory
- [ ] 3.3 Add Playwright tests: for each preset and for a logo case, download PNG and SVG, decode with a Node QR decoder, assert payload equality and 4-module quiet zone; verify on Chromium, Firefox, WebKit
- [ ] 3.4 Add a Playwright test with request interception asserting no request body or URL contains the payload or logo bytes during generation/download

## 4. Budgets

- [ ] 4.1 Add a bundle-size check reporting the generator island gzip size in CI and failing above 60 KB; verify it runs in CI

## Workflow follow-up

- One PR: `feat(qr): add rendering, styles, logo and PNG/SVG export`.
- `openspec validate add-qr-rendering --strict`, then `openspec archive add-qr-rendering`.
