# Proposal: add-launch-tool-pages

## Why

The template exists; launch needs the actual pages that match the rising queries ("no expiration", "no sign up", "bulk", Wi-Fi, WhatsApp, UPI…) and a home page that routes visitors to them. Scaffolding them now lets the owner write content in parallel with the remaining engineering changes, while the build guard keeps unfinished pages unpublished.

## What Changes

- Add a home page at `/` with an all-types generator (type selector, URL by default), the "Free forever · No sign-up · Never expires" microcopy, a directory of published tool pages, and `TODO(human)` content placeholders.
- Add ten tool page scaffolds, each `draft: true`, with placeholder bodies only:

  | Page | Slug | `tool` |
  | --- | --- | --- |
  | Website / URL | `url-qr-code-generator` | `url` |
  | Wi-Fi | `wifi-qr-code-generator` | `wifi` |
  | WhatsApp | `whatsapp-qr-code-generator` | `whatsapp` |
  | vCard | `vcard-qr-code-generator` | `vcard` |
  | Google Form | `google-form-qr-code-generator` | `google-form` |
  | UPI | `upi-qr-code-generator` | `upi` |
  | No Expiration | `qr-code-generator-no-expiration` | `url` |
  | No Sign Up | `qr-code-generator-no-sign-up` | `url` |
  | Bulk | `bulk-qr-code-generator` | `bulk` |
  | With Logo | `qr-code-generator-with-logo` | `url` (`initialPanel: logo`) |

- Frontmatter titles and descriptions are drafted by the agent within the schema limits and marked for owner review in the PR; page bodies are **not** written.
- `related` links between the scaffolds.

Out of scope: any body copy, screenshots, FAQ answers (owner writes them); the bulk generator itself (change 8 — the Bulk page stays a draft until then); month-2/3 pages (Phase 2).

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `tool-pages`: adds requirements for the home page, the launch page set and honest positioning microcopy. (Adds requirements; existing ones are unchanged.)

## Impact

- New content files under `apps/web/src/content/tools/`, `src/content/pages/home.mdx`, `src/pages/index.astro`.
- `QrTool` gains an "any type" mode with a type selector.
- `published-slugs.json` grows only when pages are flipped to `draft: false` by the owner.

## Definition of Done

- All tasks ticked; build passes with all ten pages as drafts; flipping a fixture copy to `draft: false` without content fails the build (guard works).
- Home page generator produces decodable codes for every type via the type selector (Playwright).
- Owner has reviewed titles/descriptions in the PR.
- `openspec validate add-launch-tool-pages --strict` passes; change archived.
