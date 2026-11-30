# Design: add-sharing-and-analytics

## Context

The stack names Cloudflare Web Analytics (cookieless). Its beacon records page views and Web Vitals but **has no custom-event API**, so the six product events need another transport. The project also forbids third-party scripts beyond what is essential and any cookies that require consent.

## Goals / Non-Goals

**Goals:** custom events with zero cookies, zero third-party scripts beyond the CF beacon, and a hard allowlist.

**Non-Goals:** dashboards beyond simple SQL queries; user journeys; retention metrics.

## Decisions

1. **Event transport: first-party Pages Function → Workers Analytics Engine** (recommended; pending owner confirmation).
   - The client sends `navigator.sendBeacon('/e', json)` to the site's own origin. `functions/e.ts` re-validates against the same allowlist and calls `writeDataPoint` with blobs `[event, tool, format|channel|bucket]` and the page path. It does **not** write IP, user agent or any identifier.
   - Free tier (Workers 100k requests/day, Analytics Engine included) covers expected launch traffic; cost scales linearly and stays small.
   - Alternatives: (a) Cloudflare Zaraz `zaraz.track` — needs a destination tool to store events, adds a tag manager; (b) Plausible/Umami — third-party script or self-hosting cost; (c) page-view-only analytics with no events — loses product signal. 
2. **Single allowlist module** (`events.ts`) defining event names and property enums, imported by both the browser client and the Pages Function; unit tests prove dropping of unknown names/properties.
3. **`qr_generate` dedup** uses an in-memory `Set<QrType>` per page view (no storage).
4. **Share links** are hand-built URLs (`https://wa.me/?text=`, `https://www.facebook.com/sharer/sharer.php?u=`, `https://x.com/intent/post?url=`, `https://www.linkedin.com/sharing/share-offsite/?url=`); icons are inline SVG in the repo.
5. **Image share** reuses the PNG export (1024 px) and `navigator.canShare({ files })`; the sensitive-content notice is a native `<dialog>`.

## Risks / Trade-offs

- [Pages Function makes the site not purely static] → it processes only allowlisted event names/enums, never QR data; it can be removed without affecting the tool.
- [Ad blockers block `/e`] → acceptable undercount; analytics is non-critical by spec.
- [Analytics Engine retention is limited (~3 months)] → monthly aggregate export can be added later if needed.

## Open Questions

- Owner to confirm the event transport (Decision 1). If declined, the spec stays valid; only the transport tasks change.
