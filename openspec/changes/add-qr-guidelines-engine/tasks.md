# Tasks: add-qr-guidelines-engine

## 1. Engine core

- [ ] 1.1 Add `Hint`, `Severity`, `GuidelineContext` types and `GUIDELINE_THRESHOLDS` constants; verify typecheck
- [ ] 1.2 Implement pure QR version computation (mode, byte length, ECL → version) with tests against known version boundaries
- [ ] 1.3 Implement `evaluate()` with ordering (error → warn → tip); verify the ordering test passes

## 2. Rules

- [ ] 2.1 Implement contrast and inverted-colour rules with tests at 2.9, 3.0, 4.4, 4.5 ratios and an inverted pair
- [ ] 2.2 Implement logo-area and logo-without-H rules with tests at 19 %, 20 %, 21 % and for each ECL
- [ ] 2.3 Implement high-density rule with tests for versions 10 and 11
- [ ] 2.4 Implement print-size rule with tests for warn, pass and missing-input tip; verify unit conversion
- [ ] 2.5 Implement insecure-URL and Wi-Fi-escaped rules with tests
- [ ] 2.6 Add a test proving changing a threshold constant changes rule outcomes

## 3. UI

- [ ] 3.1 Add English message catalogue and a type test that every emitted key has a message
- [ ] 3.2 Add `HintPanel` (severity icon + text, `aria-live="polite"`) and the "Test before printing" warning beside `DownloadButtons`; verify with component tests
- [ ] 3.3 Add optional print-size and scan-distance inputs feeding the engine; verify component test
- [ ] 3.4 Extend the `/test/render/` page and add Playwright tests: low contrast shows error + warning, download still succeeds, warning disappears when fixed; run axe on the panel

## Workflow follow-up

- One PR: `feat(qr): add scannability guidelines engine and hint panel`.
- `openspec validate add-qr-guidelines-engine --strict`, then `openspec archive add-qr-guidelines-engine`.
