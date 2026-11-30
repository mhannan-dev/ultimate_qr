# Design: add-qr-encoding-core

## Context

`packages/qr` exists (bootstrap) with lint rules that forbid DOM/framework imports and `any`. Encoders are consumed by a React island (single generation) and by a Web Worker (bulk), so they must run in both contexts without DOM.

## Goals / Non-Goals

**Goals:**
- One builder per type with a uniform signature: `build<Type>(input: <Type>Input, opts?: { ecl?: Ecl }) => EncodeResult`.
- `EncodeResult = { ok: true; payload: string; bytes: number } | { ok: false; errors: FieldError[] }`, `FieldError = { field: string; code: string; params?: Record<string, string | number> }`.
- A registry `encoders: Record<QrType, Encoder>` so UI and bulk code can be type-driven.

**Non-Goals:**
- Phone-number intelligence (no libphonenumber; length/format checks only).
- Parsing/decoding payloads (scanner is Phase 2).

## Decisions

1. **Return results, never throw for user input.** Forms and the bulk validation report both need *all* field errors at once. Exceptions are reserved for programmer errors.
2. **Error codes are dotted i18n keys** (`wifi.password.wpa_length`). The UI maps them to English microcopy now and to other locales in Phase 2 without touching `packages/qr`.
3. **SMS format `SMSTO:number:message`** rather than `sms:number?body=`. `SMSTO:` is understood by the built-in camera apps on current iOS and Android and by ZXing; `sms:` with `body` has inconsistent separator handling (`?` vs `&`) across platforms. Revisit if field tests show failures.
4. **Wi-Fi `H` field always emitted** (per project brief). `P` is omitted for `nopass` because some Android parsers treat an empty `P:` as a WEP key.
5. **Calendar times converted to UTC** using the browser-supplied IANA time zone passed as an explicit input field (`timeZone`), keeping the function pure and testable. Conversion uses `Intl.DateTimeFormat` offsets — no date library.
6. **Bare `VEVENT`** without a `VCALENDAR` wrapper: this is what ZXing-based and native scanners recognise as an "add to calendar" action and keeps the payload short.
7. **UPI amount normalised to two decimals** (`149.5` → `149.50`); payee name required because several UPI apps show a warning for missing `pn`.
8. **Percent-encoding** uses `encodeURIComponent` and then restores nothing — `@` in `pa` is kept literal by constructing that parameter without encoding the `@` (UPI apps reject `%40`).
9. **Capacity check uses byte-mode limits**; alphanumeric/numeric mode optimisations made by the renderer may fit more, so the check is conservative.

## Risks / Trade-offs

- [`SMSTO:` not supported by a scanner] → covered by decode tests; fallback format can be added behind the same builder.
- [Byte-mode capacity is conservative for numeric-only payloads] → acceptable; such payloads are far below the limit in practice.
- [UTC conversion edge cases at DST transitions] → explicit tests for a DST-change day in Europe/Berlin and America/New_York.
