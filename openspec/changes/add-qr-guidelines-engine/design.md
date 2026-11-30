# Design: add-qr-guidelines-engine

## Context

Encoders return payload byte length; the renderer can compute the QR version for a payload/level. The engine must stay pure (in `packages/qr`) so the bulk worker can reuse it for its validation report.

## Goals / Non-Goals

**Goals:** one pure `evaluate(input): Hint[]`, each rule an isolated function, thresholds in `GUIDELINE_THRESHOLDS`.

**Non-Goals:** camera-based scan testing (Phase 2 scanner), auto-fix buttons.

## Decisions

1. **Rule = `(ctx) => Hint | null`**, registered in an ordered array. Easy to unit test one rule and to add rules later without touching others.
2. **Contrast uses WCAG relative luminance.** Thresholds (error < 3.0, warn < 4.5) are conservative heuristics for camera scanning, not WCAG text requirements; documented as tunable.
3. **QR version comes from a pure computation** in `packages/qr` (mode + byte length + ECL → version table), not from the rendered DOM, so the engine needs no browser. Cross-checked against the renderer in E2E.
4. **Logo area** = `(imageSize × codeSide)² + cleared margin` ÷ codeSide², computed from render options, not from image pixels — deterministic and cheap.
5. **Print rule units:** print size in cm, scan distance in cm or m (UI converts). Rule: `minSide = distance / 10`, rounded up to 0.5 cm.
6. **i18n catalogue** is a typed object `Record<MessageKey, string | (params) => string>`; a type test ensures every key the engine can emit has an English message. No i18n library yet (Phase 2 decides).
7. **Panel announces via `aria-live="polite"`** with a debounced summary so rapid colour dragging does not flood screen readers.

## Risks / Trade-offs

- [Heuristic thresholds produce false alarms] → severities are tunable constants; feedback from the owner's own test results can adjust them.
- [Logo area estimate ignores transparent pixels in the logo] → errs on the safe side (over-estimates).
