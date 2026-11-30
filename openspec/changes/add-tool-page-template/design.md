# Design: add-tool-page-template

## Context

Encoders, renderer and guideline engine exist in `@freelyqr/qr`. Astro static output with `trailingSlash: 'always'`.

## Goals / Non-Goals

**Goals:** a schema that makes bad pages fail the build; a template that steers the owner's writing; one island per page.

**Non-Goals:** homepage design (change 7), SEO head tags (change 6), CMS.

## Decisions

1. **Collection** `tools` via the `glob` loader over `src/content/tools/*.mdx`, ignoring files starting with `_` (the template `_template.mdx` lives there for copy-paste). `related` uses `reference('tools')`, so unknown slugs fail the build natively.
2. **Root-level slugs** (`/wifi-qr-code-generator/`), not `/tools/wifi/…`: short, keyword-first URLs; the collection is the only root-level dynamic route, other pages are explicit files, and a build check rejects slug collisions with them.
3. **Unfinished-content guard** as a small Astro integration (`astro:build:start` hook) that scans non-draft MDX sources for `TODO(human)`. Alternative: a lint script — rejected because the build is the gate that cannot be skipped.
4. **Hydration:** `QrTool` with `client:idle`. The H1 and intro are the LCP candidates and must not wait for JS; `client:visible` was rejected because the tool is above the fold and should be ready before first interaction. A static skeleton of identical size is server-rendered to prevent CLS.
5. **Forms:** one small form component per QR type, chosen by a `tool` → component map; no form library (native inputs + encoder validation). Field state lives in the island; no persistence (privacy — Wi-Fi passwords are not stored in `localStorage`).
6. **Theme:** CSS custom properties with `prefers-color-scheme`; no toggle at launch (avoids a flash-of-wrong-theme script).
7. **`toolOptions`:** `{ initialPanel?: 'logo' | 'style' }` lets a page such as "With Logo" open the relevant panel without a separate tool type.

## Risks / Trade-offs

- [Root-level slugs collide with future static pages] → build-time collision check.
- [`client:idle` delays interactivity on slow devices] → skeleton prevents layout shift; measured in Lighthouse CI (change 11).
