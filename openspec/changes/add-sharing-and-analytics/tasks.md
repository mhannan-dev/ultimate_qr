# Tasks: add-sharing-and-analytics

## 1. Sharing

- [ ] 1.1 Add share URL builders (WhatsApp, Facebook, X, LinkedIn) using canonical URL only; verify unit tests including that form values are never accepted as input
- [ ] 1.2 Add `Share` component: Web Share link/image, fallback links with `rel="noopener noreferrer"`, Copy link with announced confirmation; verify component tests with mocked `navigator.share/canShare`
- [ ] 1.3 Add sensitive-content `<dialog>` for Wi-Fi, vCard and UPI image shares; verify component test that share waits for confirmation
- [ ] 1.4 Add Share to tool layout and home page; verify Playwright test that page load makes no request to social domains

## 2. Analytics client

- [ ] 2.1 Add `events.ts` catalogue/allowlist and `track()` client (sendBeacon, swallow all errors); verify unit tests for dropped names/properties and bucket mapping
- [ ] 2.2 Emit `tool_view`, `qr_generate` (deduped), `qr_download`, `bulk_run`, `share`; verify component/Playwright tests count events per scenario in the spec
- [ ] 2.3 Add Cloudflare Web Analytics beacon to `BaseLayout` in production builds only; verify it is absent in dev/E2E builds

## 3. Event endpoint

- [ ] 3.1 Add `apps/web/functions/e.ts` validating with the shared allowlist and writing to Analytics Engine (no IP/UA); verify unit test with a mocked binding and a 400 for invalid events
- [ ] 3.2 Document example SQL queries (events per tool per day) in `docs/analytics.md`; verify one query runs against the dataset after deploy (change 12)

## 4. Privacy verification

- [ ] 4.1 Playwright: full generate → download → share flow with request interception — no request contains payload text, and no cookies/storage entries exist afterwards; verify passes
- [ ] 4.2 Playwright: blocked `/e` endpoint does not affect generation or show errors; verify passes

## Workflow follow-up

- One PR: `feat(web): add privacy-safe sharing and cookieless analytics`.
- `openspec validate add-sharing-and-analytics --strict`, then `openspec archive add-sharing-and-analytics`.
