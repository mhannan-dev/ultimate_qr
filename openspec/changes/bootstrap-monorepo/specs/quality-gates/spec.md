# Spec Delta: quality-gates

## Purpose

Defines the automated checks that every pull request must pass before it can merge, so regressions in type safety, code style, behaviour, performance or content are caught before they reach production.

## ADDED Requirements

### Requirement: Continuous integration on every pull request
The repository SHALL run a CI pipeline on every pull request and on every push to `main` that executes, in order: dependency install from the lockfile, typecheck, lint, unit tests, production build, and end-to-end tests. Any failing step MUST fail the pipeline.

#### Scenario: A failing unit test blocks the pipeline
- **WHEN** a pull request contains a change that makes a unit test fail
- **THEN** the CI pipeline reports failure
- **AND** later steps do not report success for that run

#### Scenario: A clean pull request passes
- **WHEN** a pull request passes typecheck, lint, unit tests, build and end-to-end tests
- **THEN** the CI pipeline reports success

### Requirement: Strict TypeScript across the workspace
Every TypeScript package in the workspace SHALL compile with the compiler's `strict` mode enabled, and the typecheck step MUST fail on any type error.

#### Scenario: Type error fails the typecheck
- **WHEN** a source file in any workspace package contains a type error
- **THEN** `pnpm typecheck` exits with a non-zero status

### Requirement: No `any` in the QR package
Source files in `packages/qr` MUST NOT use the `any` type, explicitly or through an unchecked cast, and the lint step SHALL fail when they do.

#### Scenario: Explicit any is rejected
- **WHEN** a file in `packages/qr` declares a parameter of type `any`
- **THEN** `pnpm lint` exits with a non-zero status and names the file and line

### Requirement: Framework-free QR package
Source files in `packages/qr` MUST NOT import React, Astro or other UI frameworks, and MUST NOT reference DOM globals, except in files explicitly named as browser adapters (`*.browser.ts`). The lint step SHALL enforce this.

#### Scenario: React import outside a browser adapter is rejected
- **WHEN** a non-adapter file in `packages/qr` imports `react`
- **THEN** `pnpm lint` exits with a non-zero status

#### Scenario: DOM use inside a browser adapter is allowed
- **WHEN** a file named `render.browser.ts` in `packages/qr` references `document`
- **THEN** `pnpm lint` does not report an error for that reference

### Requirement: Reproducible toolchain
The repository SHALL pin the Node.js major version and the pnpm version, and CI MUST install dependencies from the committed lockfile without modifying it.

#### Scenario: Lockfile drift fails CI
- **WHEN** `package.json` changes a dependency without an updated lockfile
- **THEN** the CI install step fails
