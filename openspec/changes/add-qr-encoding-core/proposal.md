# Proposal: add-qr-encoding-core

## Why

Every tool page turns form input into a QR payload string. Getting those strings exactly right (escaping, URL encoding, line endings, field order) decides whether a printed code scans on every phone. Centralising this in pure, tested functions in `packages/qr` makes each format correct once and reusable by single and bulk generation.

## What Changes

- Add payload builders in `packages/qr` for: URL, plain text, Wi-Fi, WhatsApp, vCard 3.0, email, SMS, phone, geo location, calendar event (iCalendar VEVENT), Google Form, UPI.
- Add per-format input validation returning field-level errors with stable error codes (usable as i18n keys).
- Add a payload capacity check against the QR maximum for the chosen error-correction level.
- Add shared input/result types to `packages/types`.
- Pure functions only: no DOM, no React, no network.

Out of scope: rendering (change 3), UI forms (change 5), guideline hints (change 4), barcodes (Phase 2).

## Capabilities

### New Capabilities
- `qr-encoding`: Converting structured user input for each supported QR type into a standards-conformant payload string, with validation.

### Modified Capabilities
None.

## Impact

- New code: `packages/qr/src/encode/*`, `packages/types/src/qr-input.ts`.
- No new runtime dependencies (string handling only).
- Consumers: `add-qr-rendering`, `add-tool-page-template`, `add-bulk-generation`, `add-qr-guidelines-engine`.

## Definition of Done

- All tasks ticked; every scenario in the `qr-encoding` delta has a matching Vitest test.
- `packages/qr/src/encode` line and branch coverage ≥ 95 %.
- Lint confirms no `any` and no DOM/framework imports.
- `openspec validate add-qr-encoding-core --strict` passes; change archived.
- Decode round-trip tests for every type are added in `add-quality-gates` (they need rendering); this change ships string-level tests only.
