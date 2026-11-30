# Tasks: deploy-cloudflare-pages

## 1. Build configuration

- [ ] 1.1 Add `wrangler.toml` (Pages output dir, Analytics Engine binding) and document required env vars in `docs/deploy.md`; verify `wrangler pages dev apps/web/dist` serves the site and `/e` locally
- [ ] 1.2 Create the Pages project (owner action) with build command `pnpm --filter @freelyqr/web build`, output `apps/web/dist`, Node/pnpm versions; verify a PR preview deployment builds successfully

## 2. Headers and redirects

- [ ] 2.1 Enable Astro CSP hashes and add `apps/web/public/_headers` with CSP, HSTS, Referrer-Policy, nosniff, Permissions-Policy and cache rules; verify `curl -I` on the preview shows every header
- [ ] 2.2 Run the full E2E suite against the preview URL with CSP violation collection; verify zero violations
- [ ] 2.3 Verify the generated `_redirects` works on the preview with a fixture redirect (301 observed)
- [ ] 2.4 Add a Playwright/`curl` check that preview responses include `X-Robots-Tag: noindex`

## 3. Domain and launch

- [ ] 3.1 Attach the custom domain, configure `www` → apex and `pages.dev` → apex redirects (owner action with guidance); verify the three redirect cases with `curl -I`
- [ ] 3.2 Enable Cloudflare Web Analytics and set the beacon token; verify page views appear for the production domain
- [ ] 3.3 Verify Search Console via DNS TXT and submit `sitemap.xml`; verify Search Console reports the sitemap as read
- [ ] 3.4 Write the launch checklist and rollback procedure in `docs/deploy.md`; verify by performing one rollback on a preview/production deployment and timing it (< 5 min)
- [ ] 3.5 Complete the launch checklist (trust pages published, ≥ 1 tool page published, all CI gates green, securityheaders.com grade ≥ A); record results in the PR

## Workflow follow-up

- One PR: `chore(deploy): configure Cloudflare Pages, headers and domain`.
- `openspec validate deploy-cloudflare-pages --strict`, then `openspec archive deploy-cloudflare-pages`.
