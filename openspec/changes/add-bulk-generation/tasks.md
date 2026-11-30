# Tasks: add-bulk-generation

## 1. Pure helpers

- [ ] 1.1 Add `BULK_FREE_LIMIT`, header auto-mapping and row → typed input conversion in `packages/qr/src/bulk`; verify unit tests for each QR type's field names
- [ ] 1.2 Add file-name sanitising and de-duplication; verify tests for spaces, Unicode, empty values and duplicates
- [ ] 1.3 Add report CSV builder with formula-injection escaping; verify tests for `=`, `+`, `-`, `@` prefixes

## 2. Worker

- [ ] 2.1 Add `papaparse` and `jszip`; implement `bulk.worker.ts` parse (encoding/BOM, delimiter detection, 1 MB limit, header row) and validate steps; verify worker unit tests with fixture CSVs (comma, semicolon, tab, BOM, xlsx rejection)
- [ ] 2.2 Implement add-file / finish / cancel steps building the ZIP; verify a test that cancel discards state

## 3. UI

- [ ] 3.1 Add the bulk island: limit notice, upload, type select, column mapping with required-field indication, style panel reuse, format select; verify component tests
- [ ] 3.2 Add validation report view and report CSV download; verify component test for counts and row listing
- [ ] 3.3 Add chunked main-thread rendering loop with progress and Cancel; verify Playwright long-task test (no task > 200 ms, 4× CPU throttle, 50 rows)
- [ ] 3.4 Add > 50 rows confirmation flow; verify Playwright test with a 120-row file yields 50 codes
- [ ] 3.5 Wire `tool: bulk` pages to the bulk island (replacing the placeholder state); verify the fixture page renders it

## 4. End-to-end

- [ ] 4.1 Playwright: 50-row mixed-validity CSV for URL, Wi-Fi and vCard types, PNG and SVG; unzip and decode every file against its row; verify all pass
- [ ] 4.2 Playwright request-interception test: no request contains CSV bytes during the whole flow

## Workflow follow-up

- One PR: `feat(bulk): add in-browser CSV to ZIP bulk generator`.
- `openspec validate add-bulk-generation --strict`, then `openspec archive add-bulk-generation`.
