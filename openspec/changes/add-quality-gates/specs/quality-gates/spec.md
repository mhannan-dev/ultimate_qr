# Spec Delta: quality-gates

## ADDED Requirements

### Requirement: QR package coverage threshold
CI SHALL fail when unit-test coverage of `packages/qr` drops below 90 % of lines or 90 % of branches.

#### Scenario: Coverage drops
- **WHEN** a pull request adds untested code that lowers `packages/qr` branch coverage to 88 %
- **THEN** the unit test step fails and reports the coverage shortfall

### Requirement: Generate-then-decode matrix
CI SHALL generate a code through the real UI for every supported QR type combined with every style preset, plus a logo variant per type, download it as PNG and SVG, decode it, and fail if any decoded payload differs from the expected payload.

#### Scenario: Broken escaping is caught
- **WHEN** a change breaks Wi-Fi escaping so that the decoded payload differs
- **THEN** the decode test for Wi-Fi fails and names the type, preset and format

#### Scenario: New QR type without decode test
- **WHEN** a new QR type is added to the encoder registry without decode fixtures
- **THEN** CI fails because the matrix requires a fixture for every registered type

### Requirement: Lighthouse budgets
CI SHALL run Lighthouse with a mobile profile on the home page, one tool page and one trust page, and fail unless Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 95, LCP < 2.5 s, CLS < 0.1 and Total Blocking Time < 200 ms.

#### Scenario: Heavy script added
- **WHEN** a change makes the tool page's Performance score 84
- **THEN** the Lighthouse step fails and reports the score

### Requirement: Broken link check
CI SHALL check every internal link and in-page anchor in the built site and fail on any broken target. External links SHALL be checked weekly, producing a report without blocking merges.

#### Scenario: Link to removed page
- **WHEN** a page links to `/old-page/` that no longer exists and has no redirect
- **THEN** the link check fails and names the source page and target

### Requirement: Content validation step
CI SHALL validate all content frontmatter and Astro types in a dedicated step before the build, so schema errors are reported separately from build failures.

#### Scenario: Invalid frontmatter
- **WHEN** a tool page's `tool` value is not in the allowed list
- **THEN** the content validation step fails naming the file and field

### Requirement: Automated accessibility checks
CI SHALL run axe checks on each published page type (home, tool, bulk tool, trust page, 404) in light and dark mode and fail on any serious or critical violation.

#### Scenario: Missing form label
- **WHEN** a change removes the label of the SSID input
- **THEN** the accessibility step fails naming the rule and element

### Requirement: Network destination allowlist
CI SHALL load each published page type, run the generator, and fail if the page requests any origin other than its own and the Cloudflare Web Analytics beacon endpoints.

#### Scenario: Third-party font added
- **WHEN** a change loads a font from a third-party CDN
- **THEN** the network allowlist test fails and names the requested origin

### Requirement: Spec validation in CI
CI SHALL run strict OpenSpec validation of all specs and changes and fail on any error or warning.

#### Scenario: Requirement without scenario
- **WHEN** a pull request adds a requirement with no scenario
- **THEN** the spec validation step fails
