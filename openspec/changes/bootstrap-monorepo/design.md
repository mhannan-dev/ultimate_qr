# Design: bootstrap-monorepo

## Context

Greenfield repository (only the bootstrap prompt and `openspec/` exist). Stack is fixed by the project context; this design records only the structural choices that are not obvious from it.

## Goals / Non-Goals

**Goals:**
- One command set (`pnpm typecheck|lint|test|build|test:e2e`) that behaves identically locally and in CI.
- Enforce the `packages/qr` purity and no-`any` conventions mechanically, not by review.

**Non-Goals:**
- Deployment, preview environments, Lighthouse, decode tests (later changes).
- Creating `apps/api` (Phase 3).

## Decisions

1. **CI provider: GitHub Actions.** Cloudflare Pages builds deploys, but it cannot block a merge. Alternative: run checks only in the Pages build — rejected because a failing check would only stop a deploy, not a merge.
2. **Workspace task running: plain `pnpm -r` scripts, no Turborepo/Nx.** Three packages do not justify a task-runner dependency. Revisit if build times exceed ~3 minutes.
3. **`packages/qr` build: consumed as TypeScript source** via workspace `exports` pointing to `src/` (Astro/Vite compiles it). Alternative: a separate `tsup` build step — rejected for now; adds a build order dependency with no benefit while the only consumer is `apps/web`.
4. **Purity enforcement:** ESLint `no-restricted-imports` (react, react-dom, astro, `@astrojs/*`) and `no-restricted-globals` (window, document, navigator, HTMLElement…) on `packages/qr/src/**`, with an override that disables both for `**/*.browser.ts`. `@typescript-eslint/no-explicit-any` and `no-unsafe-*` rules as errors for `packages/qr`.
5. **Astro config:** `output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`. The trailing-slash policy is fixed now because changing it later forces redirects for every URL.
6. **Tailwind:** current major (v4) via its Vite plugin; dark mode via `prefers-color-scheme` plus a `class` override hook for a later toggle.
7. **Versions:** latest stable Astro, React and Tailwind at implementation time; Node pinned to the current LTS major (24 on this machine), pnpm pinned via `packageManager`.

## Risks / Trade-offs

- [Consuming TS source from `packages/qr` couples it to Vite's TS handling] → acceptable until a second consumer (e.g. `apps/api`) exists; then add a build step.
- [ESLint global restrictions can miss DOM use through type-only access] → `packages/qr/tsconfig.pure.json` omits the `DOM` lib and excludes `*.browser.ts` and tests; `tsconfig.json` (DOM included) covers adapters, tests and tooling so type-aware lint sees every file. `typecheck` runs both, so tsc catches what lint misses.
