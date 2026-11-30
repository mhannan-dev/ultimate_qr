# Design: add-bulk-generation

## Context

The renderer (`qr-code-styling`) needs `document` and canvas, which do not exist in a Web Worker. Encoders and guidelines are pure and run anywhere.

## Goals / Non-Goals

**Goals:** worker-based parsing/validation/ZIP; a responsive main thread; exact parity with single-code rendering.

**Non-Goals:** > 50 rows, `.xlsx`, per-row styles, resumable batches.

## Decisions

1. **Split work by capability:**
   - Worker: PapaParse (parse, delimiter detection), mapping, encoder validation, name sanitising, JSZip assembly (`STORE` compression for PNG, `DEFLATE` for SVG).
   - Main thread: rendering each payload with the same adapter used for single codes, in chunks of one code per task, yielding between codes (`scheduler.yield()` with `setTimeout` fallback); each rendered `Blob` is transferred to the worker.
   - Alternative A: render in the worker with `OffscreenCanvas` and a custom renderer — rejected: a second renderer would drift visually from single-code output and needs its own decode tests. Alternative B: render everything on the main thread at once — rejected (long tasks, frozen UI).
   - At 50 codes × ~20–40 ms each, chunked rendering keeps every task well under 200 ms.
2. **Pure bulk helpers in `packages/qr/src/bulk`** (header auto-mapping, row → input conversion, name sanitising/dedup, report CSV escaping) are unit-tested without a browser.
3. **Typed worker protocol** (`{ type: 'parse' | 'validate' | 'add-file' | 'finish' | 'cancel' }`) via `postMessage`, wrapped in a small promise helper; no Comlink dependency.
4. **Limit enforcement in one constant** `BULK_FREE_LIMIT = 50` used by UI copy, worker and tests.
5. **Download** via `URL.createObjectURL(zipBlob)`, revoked after click; ZIP name `qr-bulk-<type>-<yyyy-mm-dd>.zip`.

## Risks / Trade-offs

- [Rendering 50 × 4096 px PNG uses a lot of memory on low-end phones] → bulk PNG size capped at 2048 px; SVG recommended in UI microcopy for print.
- [`scheduler.yield` unsupported in some browsers] → `setTimeout(0)` fallback; long-task test runs on Chromium with 4× CPU throttling.
