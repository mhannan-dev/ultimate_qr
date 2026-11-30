# Tasks: add-tool-page-template

## 1. Content model

- [ ] 1.1 Add `src/content.config.ts` with the `tools` collection and Zod schema; verify fixture files with a 70-char title, 90-char description and an unknown `related` slug each fail `pnpm build`
- [ ] 1.2 Add `_template.mdx` with the six `TODO(human)` placeholder sections and headings only; verify it is ignored by the loader
- [ ] 1.3 Add the build integration rejecting non-draft pages containing `TODO(human)` and slug collisions; verify with fixture pages

## 2. Layouts and route

- [ ] 2.1 Add `BaseLayout` (skip link, header, main, footer slot, light/dark tokens, 320 px-safe) ; verify axe passes and no horizontal scroll at 320 px in Playwright
- [ ] 2.2 Add `ToolLayout` (breadcrumb, H1, island slot with static skeleton, MDX body, FAQ, related tools) and `src/pages/[slug].astro` excluding drafts; verify built routes for fixture pages and absence of draft output
- [ ] 2.3 Add `RelatedTools` and `Faq` components; verify draft filtering and empty-state rendering with component tests

## 3. Generator island

- [ ] 3.1 Add `QrTool` island composing type form, `QrPreview`, style/logo panels, `HintPanel`, `DownloadButtons`; hydrate with `client:idle` and add a `<noscript>` message; verify JS-disabled Playwright test
- [ ] 3.2 Add form components for all QR types (URL, text, Wi-Fi, WhatsApp, vCard, email, SMS, phone, geo, event, Google Form, UPI) with inline, `aria-describedby`-linked errors; verify component tests per form
- [ ] 3.3 Add Playwright tests using fixture pages: for each QR type enter valid input, download PNG, decode, compare payload; verify an invalid email shows the inline error and no preview
- [ ] 3.4 Confirm no form value is written to `localStorage`, `sessionStorage`, cookies or the URL; verify with a Playwright storage assertion

## Workflow follow-up

- One PR: `feat(web): add tool page content model, template and generator island`.
- `openspec validate add-tool-page-template --strict`, then `openspec archive add-tool-page-template`.
