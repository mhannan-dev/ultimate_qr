# Tasks: add-seo-metadata

## 1. Configuration and head tags

- [ ] 1.1 Add `src/config/site.ts` (`SITE_URL`, `BRAND_NAME`, required) and set Astro `site`; verify build fails when either is missing
- [ ] 1.2 Add `PageMeta` type and `Seo.astro` (title template, description, canonical, OG, Twitter, `lang`); wire into `BaseLayout`; verify a Playwright/HTML assertion test on a fixture page for every tag
- [ ] 1.3 Add `noindex` support and apply it to 404 and test pages; verify HTML assertion

## 2. Build checks and redirects

- [ ] 2.1 Add the SEO integration collecting `PageMeta` and failing on duplicate titles/descriptions; verify with a duplicate fixture
- [ ] 2.2 Add `src/data/redirects.ts`, `published-slugs.json` and `_redirects` generation; verify rename-with-redirect output and removed-slug failure with fixtures

## 3. Structured data, images, sitemap

- [ ] 3.1 Add JSON-LD builders (WebApplication, BreadcrumbList, FAQPage from the same FAQ data as the visible block); verify unit tests and a test asserting JSON-LD FAQ equals visible FAQ text
- [ ] 3.2 Add OG image generation with committed font and cache; verify every published page has a 1200×630 PNG and override pages do not generate one
- [ ] 3.3 Add `sitemap.xml` and `robots.txt` endpoints; verify drafts, test and noindex pages are excluded and `lastmod` matches `updated`
- [ ] 3.4 Validate a fixture page in Google's Rich Results Test and record the result in the PR description

## Workflow follow-up

- One PR: `feat(seo): add metadata, structured data, OG images, sitemap and redirects`.
- `openspec validate add-seo-metadata --strict`, then `openspec archive add-seo-metadata`.
