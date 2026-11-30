# Tasks: add-trust-pages

## 1. Content model and routes

- [ ] 1.1 Add `legal` collection schema (`title`, `description`, `updated`, `draft`) and routes for the five slugs excluding drafts; verify build output with fixture pages
- [ ] 1.2 Add `CONTACT_EMAIL` to site config (required for a published contact page); verify build fails when the contact page is published without it
- [ ] 1.3 Add a "Last updated" component formatting `updated`; verify component test

## 2. Scaffolds

- [ ] 2.1 Create five draft scaffolds with headings, `TODO(human)` placeholders and coverage checklists (privacy sections per spec; terms, disclaimer, about, contact outlines); verify they contain no prose beyond headings and placeholder instructions
- [ ] 2.2 Extend the unfinished-content guard to the `legal` collection and add the disclaimer "before printing" check; verify both failures with fixtures

## 3. Footer

- [ ] 3.1 Add `Footer.astro` with published trust links and the exact trademark notice; use it in `BaseLayout`; verify a build test that every emitted HTML file contains the notice and no link to a draft trust page
- [ ] 3.2 Verify the contact page has a `mailto:` link and no `<form>` (HTML assertion test) and axe passes on all trust pages

## Workflow follow-up

- One PR: `feat(web): add trust page scaffolds and footer with trademark notice`.
- Owner writes the five pages (ideally with legal review) and publishes them in content PRs before launch.
- `openspec validate add-trust-pages --strict`, then `openspec archive add-trust-pages`.
