# Proposal: add-sharing-and-analytics

## Why

Word of mouth is a free growth channel, and the owner needs to know which tools are used to decide what to build next (including whether to start Phase 2/3). Both must respect the privacy promise: no third-party SDKs, no cookies needing a banner, and never any QR payload content in shares or analytics.

## What Changes

- Add a `Share` component on tool pages and the home page:
  - Web Share API on supporting devices: share the page link, or share the generated PNG as a file (explicit user action).
  - Fallback plain links for WhatsApp, Facebook, X and LinkedIn, plus "Copy link". No third-party scripts, iframes or SDKs.
  - A privacy notice before sharing an image that contains a Wi-Fi password or contact details.
- Add cookieless analytics:
  - Page views via Cloudflare Web Analytics (beacon).
  - Custom events `tool_view`, `qr_generate`, `qr_download`, `bulk_run`, `share`, `waitlist_click` through a typed client with a property allowlist.
  - A first-party event endpoint (Cloudflare Pages Function → Workers Analytics Engine), because Cloudflare Web Analytics does not support custom events (see design; **open question for the owner**).

Out of scope: user-level tracking, cookies, A/B testing, the waitlist UI itself (Phase 2 — `waitlist_click` is defined but not yet emitted), advertising.

## Capabilities

### New Capabilities
- `sharing`: Letting users share a tool page or their generated image without leaking payload content or loading third-party code.
- `analytics`: Privacy-preserving, cookieless measurement of page views and a fixed set of product events.

### Modified Capabilities
None.

## Impact

- New code: `apps/web/src/components/share/*`, `apps/web/src/lib/analytics/*`, `apps/web/functions/e.ts` (Pages Function).
- Cloudflare: Web Analytics site, Analytics Engine dataset binding (configured in change 12).
- CSP (change 12) must allow the Cloudflare beacon script and endpoint.

## Definition of Done

- All tasks ticked; unit tests prove the analytics client drops any non-allowlisted property and any event not in the catalogue.
- Playwright: across a full generate → download → share flow, no outgoing request contains the payload, and no cookie or storage identifier is set.
- Share links open the correct network URLs with only the canonical page URL.
- `openspec validate add-sharing-and-analytics --strict` passes; change archived.
