# Proposal: add-trust-pages

## Why

Trust pages are required for AdSense approval, expected by users of a "privacy-first" tool, and legally needed (privacy policy, terms). The DENSO WAVE trademark notice is required when using the term "QR Code". These pages must be accurate and owner-written — the agent provides structure and checklists only.

## What Changes

- Add a `legal` content collection (MDX, Zod schema: `title`, `description`, `updated`, `draft`) and routes for `/privacy/`, `/about/`, `/contact/`, `/terms/`, `/disclaimer/`.
- Each page ships as a draft scaffold with `TODO(human)` placeholders and a checklist of sections the owner must cover (e.g. the privacy policy must cover local processing, analytics, hosting logs, future advertising cookies).
- Add the site footer: links to every published trust page and the notice "QR Code is a registered trademark of DENSO WAVE INCORPORATED." on every page.
- Show the "last updated" date on each trust page.
- Contact page uses an email link (no form, no server).

Out of scope: writing legal text, cookie banner (not needed: no consent-requiring cookies), AdSense integration (later; the privacy policy must be updated before it goes live).

## Capabilities

### New Capabilities
- `trust-pages`: Legal and trust pages, their required coverage, and the site-wide footer with trademark notice.

### Modified Capabilities
None.

## Impact

- New code/content: `src/content/legal/*.mdx`, `src/pages/[legal].astro` (or explicit routes), `src/components/layout/Footer.astro`.
- Reuses the unfinished-content guard and SEO layer.
- Launch (change 12) is blocked until all five pages are published.

## Definition of Done

- All tasks ticked; footer with trademark notice present on every built page (build test).
- Scaffolds are drafts; flipping one to published without content fails the build.
- `openspec validate add-trust-pages --strict` passes; change archived.
