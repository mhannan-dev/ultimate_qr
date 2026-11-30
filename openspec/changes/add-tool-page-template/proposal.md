# Proposal: add-tool-page-template

## Why

Every launch page (Wi-Fi, WhatsApp, UPI, …) is the same shape: a working generator above the fold and human-written guidance below. A single validated content schema and page template keeps pages consistent, fast and SEO-safe, and makes it impossible to publish a page whose human content has not been written yet.

## What Changes

- Add an Astro content collection `tools` (MDX) with a Zod schema: `title` (≤ 65 chars), `description` (120–165 chars), `tool` (enum of QR types + `bulk`), `ogImage` (optional override), `updated` (date), `related` (references to other tool pages), `faq` (question/answer list), `draft` (boolean), `toolOptions` (optional initial panel).
- Add the dynamic route `src/pages/[slug].astro` producing `/<slug>/` for every non-draft page.
- Add the base site layout (header, main, footer slot, skip link, light/dark theme) and the tool page layout (breadcrumb, H1, generator island, MDX body, FAQ, related tools).
- Add the `QrTool` React island: per-type input forms using the encoders, inline validation errors, style controls, logo, preview, hints and downloads.
- Add an MDX page template containing `{/* TODO(human): … */}` placeholders for intro, step-by-step guide with screenshots, use cases, own test results, troubleshooting and FAQ.
- Add a build guard: a non-draft page that still contains `TODO(human)` fails the production build.

Out of scope: SEO metadata (change 6), actual launch pages (change 7), bulk tool UI (change 8), sharing (change 9), footer legal links (change 10).

## Capabilities

### New Capabilities
- `tool-pages`: Content model, routing, layout and interactive generator for individual tool landing pages.

### Modified Capabilities
None.

## Impact

- New code: `apps/web/src/content.config.ts`, `src/content/tools/`, `src/layouts/*`, `src/pages/[slug].astro`, `src/components/tool/*`.
- Uses `@freelyqr/qr` encoders, renderer and guidelines.
- First page in the repo to ship client JS (only the tool island).

## Definition of Done

- All tasks ticked; a fixture page renders, validates and generates a decodable code for every QR type.
- Schema violations (e.g. 70-char title) fail `pnpm build` with a clear message.
- Draft pages and pages with `TODO(human)` behave as specified (tested).
- Tool page passes axe (no serious/critical issues) in light and dark mode and at 360 px width.
- `openspec validate add-tool-page-template --strict` passes; change archived.
