# Proposal: add-seo-metadata

## Why

The product lives on organic search for queries like "free qr code generator no expiration". Every page needs correct, unique metadata, structured data and social previews, and URLs must never silently break. Doing this once, centrally and build-enforced, is cheaper than fixing it page by page after launch.

## What Changes

- Add a `Seo` head component used by every layout: `<title>` via template `%s | <Brand>`, meta description, canonical URL, Open Graph and Twitter card tags, `html lang`.
- Add a build check that fails on duplicate titles or descriptions across all published pages.
- Add build-time Open Graph image generation (1200×630 PNG per page, from frontmatter title and tool type), with per-page `ogImage` override.
- Add JSON-LD: `WebApplication` on tool pages, `BreadcrumbList` on all non-home pages, `FAQPage` when a page has FAQ entries.
- Add `sitemap.xml` (published, indexable pages only, `lastmod` from `updated`) and `robots.txt`.
- Add a redirect registry plus a committed published-slug lock file; the build generates `_redirects` (301) and fails when a published slug disappears without a redirect.
- Site URL and brand name come from configuration.

Out of scope: hreflang (Phase 2 `add-i18n`), Search Console verification (change 12), page copy.

## Capabilities

### New Capabilities
- `seo-metadata`: Page-level metadata, structured data, social images, sitemap, robots and URL-stability redirects.

### Modified Capabilities
None.

## Impact

- New code: `apps/web/src/components/seo/*`, `apps/web/src/lib/seo/*`, an Astro integration for checks and `_redirects`, `src/data/redirects.ts`, `published-slugs.json`.
- New dev dependencies: `@astrojs/sitemap` (or a hand-written endpoint), `satori` + `@resvg/resvg-js` for OG images (build time only, zero client JS).
- Requires decision on brand name and production domain (open question).

## Definition of Done

- All tasks ticked; build fails on a duplicate title fixture and on a removed slug without redirect.
- Rich Results Test (manual, recorded in PR) shows valid WebApplication, BreadcrumbList and FAQPage for a fixture page.
- OG image for every published page exists at 1200×630.
- `openspec validate add-seo-metadata --strict` passes; change archived.
