# Proposal: add-quality-gates

## Why

The product promise is "it just scans" and "it's fast and private". Those promises must be checked on every pull request, not by hand before launch: every QR type and style must decode, pages must meet performance/SEO/accessibility budgets, links must not break, and no page may contact unexpected third parties.

## What Changes

- Coverage gate for `packages/qr` (≥ 90 % lines and branches overall; ≥ 95 % for encoders, already set).
- Generate-then-decode matrix in Playwright: every QR type × every style preset, plus logo variants, in Chromium; a representative subset in Firefox and WebKit.
- Lighthouse CI on the home page, one tool page and one trust page (mobile profile): Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 95, plus LCP < 2.5 s, CLS < 0.1, TBT < 200 ms.
- Internal broken-link and anchor check on the built site (blocking); weekly external-link check (non-blocking report).
- Explicit content/frontmatter validation step (`astro check` + content sync) so schema errors appear as their own CI step.
- Automated axe checks on every published page type in light and dark mode.
- Network allowlist test: published pages may only contact their own origin and the Cloudflare Web Analytics beacon.
- `openspec validate --all --strict` in CI.

Out of scope: visual regression testing, real-device scanning lab (owner's own test results are documented as page content).

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `quality-gates`: adds requirements for coverage, decode matrix, Lighthouse budgets, link checks, content validation, accessibility checks, network allowlist and spec validation. (Adds requirements; existing ones unchanged.)

## Impact

- New dev dependencies: `@lhci/cli`, `@axe-core/playwright`, a Node QR decoder (`jsqr` or `@zxing/library`), a link checker (`linkinator` or `lychee` action).
- CI duration increases (decode matrix parallelised by shard).
- New workflow `.github/workflows/weekly-links.yml`.

## Definition of Done

- All tasks ticked; each gate is shown to fail on a deliberately broken fixture once (recorded in the PR), then passes.
- Full CI ≤ 15 minutes on a pull request.
- `openspec validate add-quality-gates --strict` passes; change archived.
