# Design: add-seo-metadata

## Context

Tool pages exist with validated frontmatter. Static output on Cloudflare Pages, which reads `_redirects` from the output root.

## Goals / Non-Goals

**Goals:** all SEO rules enforced by the build; zero client JS for SEO.

**Non-Goals:** hreflang, analytics, Search Console setup.

## Decisions

1. **Single source of page metadata.** A `PageMeta` object (title, description, path, ogImage, breadcrumbs, faq, kind) is produced by every page and consumed by `Seo.astro`, the JSON-LD builder, the OG generator, the sitemap and the duplicate check. Prevents drift between visible FAQ and FAQPage JSON-LD.
2. **Duplicate / slug checks run in an `astro:build:done` integration** that reads the collected `PageMeta` registry. Alternative (separate script) rejected — it could be forgotten in CI.
3. **OG images with `satori` + `@resvg/resvg-js` at build time**, written to `/og/<slug>.png`. One local font file committed (no Google Fonts fetch at build). Alternative: Cloudflare Worker on-demand images — rejected (server cost, not static).
4. **URL stability via `published-slugs.json`.** The build compares current slugs to this committed list: added slugs are appended automatically (the developer commits the diff); missing slugs require an entry in `src/data/redirects.ts`. This catches accidental renames without needing history from previous deploys.
5. **Sitemap via a hand-written endpoint** (`sitemap.xml.ts`) instead of `@astrojs/sitemap`, so `lastmod` comes from `updated` and the exclusion rules reuse `PageMeta`. Single sitemap file is enough below 50,000 URLs.
6. **Configuration:** `SITE_URL` (Astro `site`) and `BRAND_NAME` in `src/config/site.ts`; both required, build fails if missing.

## Risks / Trade-offs

- [OG generation slows the build] → cache images keyed by a hash of title+tool in `node_modules/.cache`.
- [FAQ rich results are now limited by Google to authoritative sites] → FAQPage remains valid markup; no rankings depend on it.
