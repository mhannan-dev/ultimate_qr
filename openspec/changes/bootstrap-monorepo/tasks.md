# Tasks: bootstrap-monorepo

## 1. Repository and workspace

- [x] 1.1 Run `git init`, add `.gitignore` (node_modules, dist, .astro, .wrangler, coverage, test-results, .env*) and `.editorconfig`; verify `git status` shows no ignored artefacts
- [x] 1.2 Create root `package.json` (private, `packageManager` pinned pnpm, `engines.node`), `pnpm-workspace.yaml` (`apps/*`, `packages/*`) and `.nvmrc`; verify `pnpm install` succeeds and writes `pnpm-lock.yaml`
- [x] 1.3 Add `tsconfig.base.json` with `strict: true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true`; verify `pnpm typecheck` runs across all packages

## 2. Packages

- [x] 2.1 Scaffold `packages/types` (TS source export, no runtime deps) with one exported type; verify it typechecks
- [x] 2.2 Scaffold `packages/qr` (TS source export, `tsconfig.pure.json` without DOM lib excluding `*.browser.ts`, `tsconfig.json` with DOM for adapters, tests and tooling) with one pure placeholder function and a Vitest test; verify `pnpm --filter @freelyqr/qr test` passes
- [x] 2.3 Scaffold `apps/web` with Astro (static output, `trailingSlash: 'always'`), `@astrojs/react`, `@astrojs/mdx`, Tailwind; add a minimal home page that imports the `packages/qr` placeholder at build time; verify `pnpm build` produces `apps/web/dist/index.html` with no client JS

## 3. Lint and format

- [x] 3.1 Add ESLint flat config with typescript-eslint (type-aware) and Prettier; verify `pnpm lint` passes on the scaffold
- [x] 3.2 Add `packages/qr` restrictions (no-explicit-any, no-unsafe-*, restricted imports/globals with `*.browser.ts` override); verify by temporarily adding `any` and a `react` import — `pnpm lint` fails — then revert

## 4. Tests

- [x] 4.1 Add Vitest workspace config covering `packages/*` and `apps/web`; verify `pnpm test` runs all placeholder tests
- [x] 4.2 Add Playwright config that serves `apps/web/dist` with `astro preview`, plus a smoke test asserting the home page returns 200 and has an `<h1>`; verify `pnpm test:e2e` passes after `pnpm build`

## 5. CI

- [ ] 5.1 Add `.github/workflows/ci.yml` (pull_request + push to main): setup pnpm/node with cache, `pnpm install --frozen-lockfile`, typecheck, lint, test, build, install Playwright Chromium, test:e2e; verify with `act` or by opening the first PR and seeing a green run
- [x] 5.2 Add a short `README.md` listing the root scripts and the OpenSpec workflow (no marketing copy); verify every documented command runs as written

## Workflow follow-up

- Open one PR for this change (Conventional Commit: `chore: bootstrap monorepo`).
- After review and green CI, run `openspec validate bootstrap-monorepo --strict` and `openspec archive bootstrap-monorepo`.
