# Proposal: bootstrap-monorepo

## Why

The repository is empty. Every later change needs the same foundation: a pnpm workspace, a static Astro app, a framework-free QR package, strict TypeScript, and a CI pipeline that blocks broken code from merging. Setting the gates up first means every later change is checked from its first commit.

## What Changes

- Initialise a git repository and a pnpm workspace with `apps/web`, `packages/qr` and `packages/types` (`apps/api` is reserved but **not** created; Phase 3 only).
- Scaffold `apps/web` as an Astro project with static output, the React integration (for islands only), Tailwind CSS, and MDX.
- Scaffold `packages/qr` and `packages/types` as TypeScript libraries with no runtime dependencies yet.
- Shared `tsconfig.base.json` with `strict: true`; every package extends it.
- ESLint (flat config) + Prettier. `packages/qr` forbids `any` and forbids importing React, Astro or DOM globals outside `*.browser.ts` files.
- Vitest workspace config; one placeholder unit test per package.
- Playwright config with one smoke test that loads the home page from the built site.
- GitHub Actions CI skeleton: install → typecheck → lint → unit → build → E2E smoke, running on every pull request and on pushes to `main`.
- Root scripts: `pnpm dev`, `pnpm build`, `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm test:e2e`.
- Node version pinned via `.nvmrc` and `engines`; pnpm version pinned via `packageManager`.

Out of scope: any QR feature, any page content, deployment (change 12), Lighthouse CI and decode tests (change 11).

## Capabilities

### New Capabilities
- `quality-gates`: Automated checks every pull request must pass before merge (typecheck, lint, unit, build, E2E). Later extended by `add-quality-gates`.

### Modified Capabilities
None.

## Impact

- New files only: workspace root config, `apps/web`, `packages/qr`, `packages/types`, `.github/workflows/ci.yml`.
- New dev dependencies: astro, @astrojs/react, @astrojs/mdx, tailwindcss, react, react-dom, typescript, eslint, typescript-eslint, prettier, vitest, @playwright/test.
- CI minutes on GitHub Actions (free tier is sufficient).

## Definition of Done

- All tasks in `tasks.md` are ticked.
- `pnpm install && pnpm typecheck && pnpm lint && pnpm test && pnpm build && pnpm test:e2e` passes locally on a clean clone.
- CI runs green on the pull request that introduces this change.
- A deliberately introduced `any` in `packages/qr` makes `pnpm lint` fail (verified once, then reverted).
- `openspec validate bootstrap-monorepo --strict` passes and the change is archived.
