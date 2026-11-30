# Tasks: add-launch-tool-pages

## 1. Generator modes

- [ ] 1.1 Add "any type" mode with an accessible type selector to `QrTool` (default URL); verify Playwright test switching to each type and decoding the result
- [ ] 1.2 Add the "Free forever · No sign-up · Static codes never expire" microcopy beside downloads; verify a component test and a Playwright test that no account/email/payment prompt appears in the full flow
- [ ] 1.3 Add a placeholder state for `tool: bulk` (until change 8); verify component test

## 2. Home page

- [ ] 2.1 Add `pages/home.mdx` singleton with `TODO(human)` placeholders and include it in the unfinished-content guard; verify build fails when it is marked ready but still has a placeholder
- [ ] 2.2 Add `src/pages/index.astro` with generator, tool directory (published pages only) and home content; verify a Playwright test that drafts are not linked and published fixtures are

## 3. Launch scaffolds

- [ ] 3.1 Create the ten MDX scaffolds from `_template.mdx` with `draft: true`, tool types, `toolOptions` for With Logo, and `related` links; verify `pnpm build` passes and emits none of them
- [ ] 3.2 Draft titles (≤ 65) and descriptions (120–165) for each scaffold and list them in the PR for owner review; verify schema and duplicate checks pass
- [ ] 3.3 Add a build-log summary listing draft pages and remaining `TODO(human)` counts; verify output in a local build

## Workflow follow-up

- One PR: `feat(content): scaffold launch tool pages and home page`.
- Owner writes content and flips pages to `draft: false` in separate content PRs (no OpenSpec change needed for content-only edits).
- `openspec validate add-launch-tool-pages --strict`, then `openspec archive add-launch-tool-pages`.
