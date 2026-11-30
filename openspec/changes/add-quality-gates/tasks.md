# Tasks: add-quality-gates

## 1. Unit and spec gates

- [ ] 1.1 Set `packages/qr` coverage thresholds (90 % lines/branches overall) in Vitest; verify CI fails on a fixture that lowers coverage, then remove the fixture
- [ ] 1.2 Add a CI step `openspec validate --all --strict --no-interactive` with a pinned OpenSpec version; verify it fails on a requirement without a scenario, then revert
- [ ] 1.3 Add a dedicated content validation step (`astro sync` + `astro check`) before build; verify it fails on an invalid `tool` value

## 2. Decode matrix

- [ ] 2.1 Add Node decoder helpers (PNG via pngjs, SVG via resvg) with `@zxing/library`; verify unit tests on known-good images
- [ ] 2.2 Add `e2e/fixtures/payloads.ts` and a test asserting fixture keys equal encoder registry keys; verify it fails when a registry key lacks a fixture
- [ ] 2.3 Add registry × preset × {PNG, SVG} × {no logo, logo} decode tests (Chromium, sharded) and a per-type subset on Firefox/WebKit; verify all pass and a broken Wi-Fi escape fixture fails

## 3. Site gates

- [ ] 3.1 Add Lighthouse CI config with mobile profile, 3 runs, budgets from the spec on home, one tool page and one trust page; verify a heavy-script fixture fails
- [ ] 3.2 Add axe tests for home, tool, bulk, trust and 404 pages in light and dark mode; verify a removed label fails
- [ ] 3.3 Add network allowlist Playwright test across page types including a generate+download flow; verify a third-party font fixture fails
- [ ] 3.4 Add `linkinator` internal link check over `dist/`; verify a broken link fixture fails
- [ ] 3.5 Add weekly external link workflow with `lychee` opening an issue on failure; verify with a manual workflow dispatch

## 4. CI integration

- [ ] 4.1 Order CI steps (validate specs → content → typecheck → lint → unit → build → link check → E2E/decode shards → axe/network → Lighthouse) with caching; verify total PR CI time ≤ 15 minutes on the PR

## Workflow follow-up

- One PR: `ci: add decode matrix, Lighthouse, a11y, link and network gates`.
- `openspec validate add-quality-gates --strict`, then `openspec archive add-quality-gates`.
