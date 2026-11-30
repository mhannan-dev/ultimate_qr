# FreelyQR

Free, privacy-first QR code generator: no expiration, no sign-up. All QR generation runs in the browser; the site is a static Astro build.

## Requirements

- Node.js 24 (see `.nvmrc`)
- pnpm 11 (pinned via `packageManager`; run `corepack enable` once)

## Workspace

| Path             | Purpose                                                                         |
| ---------------- | ------------------------------------------------------------------------------- |
| `apps/web`       | Astro site (static output, React islands for tools, Tailwind CSS)               |
| `packages/qr`    | Framework-free QR logic. DOM access only in `*.browser.ts` adapters; no `any`.  |
| `packages/types` | Shared TypeScript types                                                         |
| `e2e`            | Playwright end-to-end tests (run against the production build)                  |
| `openspec`       | Specs and change proposals ([OpenSpec](https://github.com/Fission-AI/OpenSpec)) |

## Scripts

Run from the repository root:

| Command            | What it does                                                       |
| ------------------ | ------------------------------------------------------------------ |
| `pnpm install`     | Install all workspace dependencies                                 |
| `pnpm dev`         | Start the Astro dev server                                         |
| `pnpm build`       | Build the static site to `apps/web/dist`                           |
| `pnpm preview`     | Serve the production build locally                                 |
| `pnpm typecheck`   | Type-check every package (`tsc`, `astro check`)                    |
| `pnpm lint`        | ESLint with zero warnings allowed                                  |
| `pnpm format`      | Format files with Prettier (`pnpm format:check` to verify only)    |
| `pnpm test`        | Vitest unit tests for all packages                                 |
| `pnpm test:e2e`    | Playwright tests; run `pnpm build` first                           |

First-time Playwright setup: `pnpm exec playwright install chromium`.

On Windows, `.\run.ps1` starts the dev server, and `.\run.ps1 <task>` wraps these commands (`setup`, `dev`, `build`, `preview`, `test`, `e2e`, `lint`, `format`, `check`, `clean`). `.\run.ps1 check` runs the full CI pipeline locally, including OpenSpec validation.

## Workflow

Development follows OpenSpec: every feature starts as a change in `openspec/changes/<id>/` (proposal, spec deltas, design, tasks), is reviewed, then implemented one change per pull request with Conventional Commit messages.

| Command                              | Purpose                                         |
| ------------------------------------ | ----------------------------------------------- |
| `openspec list`                      | Changes in progress                             |
| `openspec show <id>`                 | Read a change or spec                           |
| `openspec validate --all --strict`   | Validate all specs and changes                  |
| `openspec archive <id>`              | Merge a finished change into `openspec/specs/`  |
