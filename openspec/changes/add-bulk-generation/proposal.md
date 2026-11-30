# Proposal: add-bulk-generation

## Why

"bulk qr code generator" is up 1,300 %, and most competitors gate bulk behind sign-up or payment. A free, private, in-browser bulk tool (CSV in, ZIP out) is a strong differentiator — and because it runs on the user's device it costs nothing to serve.

## What Changes

- Add a bulk generator island for `tool: bulk` pages: CSV upload, QR type selection (one type per batch), column-to-field mapping, shared style options (colours, shapes, logo), PNG or SVG output.
- Parse and validate the CSV in a Web Worker (PapaParse); build the ZIP in the worker (JSZip).
- Show a per-row validation report (row, field, message) before generating; invalid rows are skipped, not fatal.
- Free limit: 50 codes per batch, stated up front; larger files are processed up to the first 50 data rows after the user confirms.
- Progress indicator and Cancel; the page stays responsive throughout.
- Optional file-name column; names are sanitised and de-duplicated.

Out of scope: more than 50 codes per batch, paid tiers, Excel (`.xlsx`) input, server-side processing of any kind, per-row styles.

## Capabilities

### New Capabilities
- `bulk-generation`: Generating many QR codes from a CSV file on the user's device and downloading them as a ZIP.

### Modified Capabilities
None.

## Impact

- New runtime dependencies (bulk island and worker only): `papaparse`, `jszip`.
- New code: `apps/web/src/components/bulk/*`, `apps/web/src/workers/bulk.worker.ts`, `packages/qr/src/bulk/*` (pure mapping/validation/naming).
- Reuses encoders, renderer, guidelines.
- CSP (change 12) must allow `worker-src 'self'`.

## Definition of Done

- All tasks ticked; Playwright run of a 50-row mixed-validity CSV produces a ZIP whose every file decodes to its row's payload.
- No long task > 200 ms on the main thread during a 50-row run (Chromium trace, 4× CPU throttle).
- No network request contains CSV contents (interception test).
- `openspec validate add-bulk-generation --strict` passes; change archived.
