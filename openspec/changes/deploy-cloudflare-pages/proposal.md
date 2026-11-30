# Proposal: deploy-cloudflare-pages

## Why

The site must go live on a fast, near-zero-cost static host with strong security defaults. Cloudflare Pages gives global CDN, preview deployments per pull request and header/redirect files, matching the static-first principle. Security headers (CSP, HSTS) back up the privacy promise technically: even an injected script could not exfiltrate data to an unknown origin.

## What Changes

- Configure a Cloudflare Pages project connected to the repository: build command, output directory, Node/pnpm versions, environment variables (`SITE_URL`, `BRAND_NAME`, `CONTACT_EMAIL`, `PUBLIC_CF_BEACON_TOKEN`).
- Preview deployments for every pull request, never indexed by search engines.
- Custom domain (apex canonical, `www` → apex 301) with HTTPS only; production `*.pages.dev` host 301 → custom domain.
- `_headers`: Content-Security-Policy, Strict-Transport-Security, Referrer-Policy, X-Content-Type-Options, Permissions-Policy, frame protections, cache rules (immutable hashed assets, revalidated HTML).
- Deploy the generated `_redirects`.
- Bind the Analytics Engine dataset for the event endpoint; enable Cloudflare Web Analytics.
- Verify Google Search Console via DNS and submit the sitemap.
- Launch checklist (all trust pages published, at least one tool page published, all gates green) and rollback procedure.

Out of scope: `api.` and `go.` subdomains (Phase 3), AdSense, Workers beyond the analytics event function.

## Capabilities

### New Capabilities
- `site-hosting`: How the static site is served in production and preview: domains, HTTPS, security headers, caching, redirects and indexing rules.

### Modified Capabilities
None.

## Impact

- New files: `apps/web/public/_headers`, `wrangler.toml` (Pages config + bindings), `docs/deploy.md`.
- Cloudflare account setup (owner action): Pages project, custom domain DNS, Bulk Redirect for `pages.dev`, Web Analytics site, Analytics Engine dataset.
- Requires owner input: production domain, contact email (open questions).

## Definition of Done

- All tasks ticked; production URL serves the site over HTTPS with all headers (verified with `curl -I` and securityheaders.com grade A or better).
- A PR preview deployment exists and returns `X-Robots-Tag: noindex`.
- CSP produces no violations in the full E2E suite run against the preview URL.
- Sitemap submitted in Search Console; launch checklist completed and recorded.
- `openspec validate deploy-cloudflare-pages --strict` passes; change archived.
