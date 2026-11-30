# Tasks: add-qr-encoding-core

## 1. Shared types

- [ ] 1.1 Add `QrType` union, per-type input interfaces, `Ecl`, `FieldError` and `EncodeResult` to `packages/types`; verify `pnpm typecheck` passes
- [ ] 1.2 Add `escape.ts` helpers (Wi-Fi, vCard/iCalendar text, RFC 6068 percent-encoding) with unit tests for every special character; verify `pnpm --filter @freelyqr/qr test` passes

## 2. Simple builders

- [ ] 2.1 Implement URL builder + tests for scheme prepending, http allowed, `javascript:`/`data:`/`file:` rejected, missing host
- [ ] 2.2 Implement text builder + tests for Unicode, line breaks, whitespace-only rejection
- [ ] 2.3 Implement phone, SMS and email builders + tests for every scenario in the spec delta
- [ ] 2.4 Implement geo builder + tests for rounding to 6 decimals and range errors
- [ ] 2.5 Implement Google Form builder + tests for `docs.google.com/forms/`, `forms.gle`, and non-form rejection

## 3. Structured builders

- [ ] 3.1 Implement Wi-Fi builder + tests for WPA/WEP/nopass, hidden flag, length rules, and all escaping scenarios
- [ ] 3.2 Implement WhatsApp builder + tests for number normalisation, optional text, leading-zero rejection
- [ ] 3.3 Implement vCard 3.0 builder + tests for minimal contact, all fields, escaping, CRLF endings, name-required error
- [ ] 3.4 Implement calendar event builder + tests for timed (UTC conversion incl. a DST day), all-day, escaping, end-before-start
- [ ] 3.5 Implement UPI builder + tests for amount normalisation, optional fields, VPA validation, `@` kept literal

## 4. Cross-cutting

- [ ] 4.1 Implement capacity check per error-correction level and apply it in every builder; verify tests at limit and limit+1 bytes for each level
- [ ] 4.2 Export the `encoders` registry and a property test asserting every builder is deterministic (same input → same output, 100 random inputs); verify passes
- [ ] 4.3 Enable coverage thresholds (≥ 95 % lines/branches for `src/encode`) in Vitest; verify `pnpm test --coverage` meets them
- [ ] 4.4 Document each builder's input and output format in `packages/qr/README.md`; verify every example matches a passing test

## Workflow follow-up

- One PR: `feat(qr): add payload encoders for all launch QR types`.
- `openspec validate add-qr-encoding-core --strict`, then `openspec archive add-qr-encoding-core`.
