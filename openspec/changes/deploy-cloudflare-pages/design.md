# Design: deploy-cloudflare-pages

## Context

Static Astro output in `apps/web/dist`, one Pages Function (`/e`, analytics), generated `_redirects`. Pages applies `_headers` and `_redirects` from the output root. Pages adds `X-Robots-Tag: noindex` to preview deployments by default; we keep that and add a test.

## Goals / Non-Goals

**Goals:** A-grade security headers without breaking Astro islands; reproducible deploy config in the repo.

**Non-Goals:** multi-region data, `api.`/`go.` subdomains, WAF rules beyond defaults.

## Decisions

1. **Git-integrated Pages builds** (Cloudflare builds on push; PRs get previews). Alternative: GitHub Actions + `wrangler pages deploy` — kept as fallback if build minutes or Node version support become a problem. Merges are still gated by GitHub CI (change 1/11).
2. **CSP without `'unsafe-inline'` for scripts.** Astro islands use small inline bootstrap scripts; use Astro's built-in CSP support to emit script hashes (meta CSP for hashes) combined with `_headers` CSP for directives that cannot be set by meta (`frame-ancestors`). If Astro's CSP support is insufficient at implementation time, fall back to moving inline scripts to external files; `'unsafe-inline'` for scripts is not acceptable. `style-src` may allow `'unsafe-inline'` (low risk; Tailwind/Astro scoped styles).
3. **Directive set:** `default-src 'self'; script-src 'self' <hashes> https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; img-src 'self' data: blob:; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`.
4. **Apex canonical, `www` → apex** via a Cloudflare redirect rule; `pages.dev` production host → apex via Bulk Redirects (Pages `_redirects` cannot match hostnames).
5. **HSTS without `preload` at launch**; add `preload` after 30 days of clean operation (it is hard to undo).
6. **Permissions-Policy disables camera now**; the Phase 2 scanner change will enable `camera=(self)` explicitly.
7. **Config as code:** `wrangler.toml` with `pages_build_output_dir` and the Analytics Engine binding; secrets/vars set in the dashboard or via Wrangler, never committed.

## Risks / Trade-offs

- [CSP breaks hydration] → E2E suite runs against the preview deployment with CSP violation reporting before promoting to production.
- [Preview deployments expose unfinished work] → drafts are never built; previews are `noindex`.

## Migration Plan

1. Create Pages project and preview with a PR. 2. Run E2E + Lighthouse against preview. 3. Attach custom domain, DNS, redirects. 4. Search Console DNS verification and sitemap submission. 5. Rollback = "Rollback to this deployment" in the Pages dashboard (documented with screenshots by the owner).
