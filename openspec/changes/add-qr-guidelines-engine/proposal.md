# Proposal: add-qr-guidelines-engine

## Why

Most "my QR code doesn't scan" problems are predictable: low contrast, inverted colours, oversized logos, dense codes printed too small. Catching them before printing is a trust feature competitors lack and a concrete reason to prefer this tool. Hints must inform, never block: the user stays in control of their download.

## What Changes

- Add a pure rules engine in `packages/qr/src/guidelines` that takes the payload, encoding metadata and render options (plus optional print size and scan distance) and returns hints of severity `error`, `warn` or `tip`.
- Rules: low contrast, inverted colours, logo area > 20 %, logo without level H, high density (version > 10), print size vs scan distance (≈ distance ÷ 10), `http://` instead of `https://`, Wi-Fi special characters escaped.
- All thresholds live in one exported constants object.
- Hints carry i18n message keys; add an English message catalogue in `apps/web`.
- Add a `HintPanel` React component and a "Test before printing" warning shown next to download buttons whenever an error hint is present. Downloads stay enabled.
- Add optional "print size" and "scan distance" inputs to feed the print rule.

Out of scope: languages other than English (Phase 2 `add-i18n`), automatic fixing of problems.

## Capabilities

### New Capabilities
- `qr-guidelines`: Evaluating a QR configuration against scannability rules and presenting non-blocking hints.

### Modified Capabilities
None.

## Impact

- New code: `packages/qr/src/guidelines/*`, `apps/web/src/i18n/en.ts`, `apps/web/src/components/qr/HintPanel.tsx`.
- Depends on encoder metadata (byte length) and the renderer's computed QR version from `add-qr-rendering`.

## Definition of Done

- All tasks ticked; every rule has unit tests at, just below and just above its threshold.
- Playwright test shows the hint panel and the "test before printing" warning for a low-contrast code, and the download still works.
- Hint panel passes axe accessibility checks and announces changes politely.
- `openspec validate add-qr-guidelines-engine --strict` passes; change archived.
