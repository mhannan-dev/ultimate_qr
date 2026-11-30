# Spec Delta: qr-guidelines

## Purpose

Checks a QR code configuration against known scannability risks and shows the user non-blocking hints (error, warn, tip) before they download or print.

## ADDED Requirements

### Requirement: Hint model
The guidelines engine SHALL return a list of hints, each with a rule id, a severity of `error`, `warn` or `tip`, an i18n message key and optional message parameters. Hints MUST be ordered error, then warn, then tip.

#### Scenario: Mixed severities are ordered
- **WHEN** a configuration triggers a tip, an error and a warning
- **THEN** the returned list contains the error first, the warning second and the tip last

#### Scenario: Clean configuration
- **WHEN** a black-on-white `https` URL code without logo is evaluated with no print size given
- **THEN** no hint of severity `error` or `warn` is returned

### Requirement: Configurable thresholds
All numeric rule thresholds SHALL be defined in a single exported constants object, and the engine MUST read thresholds only from it.

#### Scenario: Threshold changed
- **WHEN** the maximum logo area constant is changed from 20 % to 15 %
- **THEN** a logo covering 17 % of the code produces the logo-area error without other code changes

### Requirement: Low contrast rule
The engine SHALL compute the contrast ratio between foreground and background colours and return an `error` below 3:1 and a `warn` from 3:1 up to but excluding 4.5:1.

#### Scenario: Very low contrast
- **WHEN** the foreground is `#999999` on background `#FFFFFF` (about 2.8:1)
- **THEN** an `error` hint with key `guideline.contrast.low` is returned

#### Scenario: Borderline contrast
- **WHEN** the contrast ratio is 4.0:1
- **THEN** a `warn` hint with key `guideline.contrast.borderline` is returned

### Requirement: Inverted colours rule
The engine SHALL return a `warn` when the foreground colour is lighter than the background colour.

#### Scenario: White on black
- **WHEN** the foreground is `#FFFFFF` and the background is `#000000`
- **THEN** a `warn` hint with key `guideline.colors.inverted` is returned

### Requirement: Logo area rule
The engine SHALL return an `error` when the logo, including its cleared background, covers more than 20 % of the code area excluding the quiet zone.

#### Scenario: Oversized logo
- **WHEN** the logo covers 25 % of the code area
- **THEN** an `error` hint with key `guideline.logo.too_large` and parameter `percent` 25 is returned

### Requirement: Logo without level H rule
The engine SHALL return an `error` when a logo is present and the error-correction level is not H.

#### Scenario: Logo with level M
- **WHEN** a logo is present and the user has set level M
- **THEN** an `error` hint with key `guideline.logo.ecl_not_h` is returned

### Requirement: High density rule
The engine SHALL return a `warn` when the QR version needed for the payload is greater than 10.

#### Scenario: Long vCard
- **WHEN** the payload requires QR version 14
- **THEN** a `warn` hint with key `guideline.density.high` and parameter `version` 14 is returned

### Requirement: Print size rule
When the user provides a print size and a scan distance, the engine SHALL return a `warn` if the printed code side is smaller than scan distance ÷ 10, stating the recommended minimum. Without both values it SHALL return a `tip` explaining the rule.

#### Scenario: Poster too small for distance
- **WHEN** print size is 10 cm and scan distance is 2 m
- **THEN** a `warn` hint with key `guideline.print.too_small` and parameter `minCm` 20 is returned

#### Scenario: No print information
- **WHEN** neither print size nor scan distance is provided
- **THEN** a `tip` hint with key `guideline.print.size_rule` is returned

### Requirement: Insecure URL rule
The engine SHALL return a `warn` when a URL-based payload uses `http://`.

#### Scenario: http link
- **WHEN** the URL payload is `http://example.com`
- **THEN** a `warn` hint with key `guideline.url.insecure` is returned

### Requirement: Wi-Fi escaping tip
The engine SHALL return a `tip` when a Wi-Fi SSID or password contained characters that were escaped, so the user knows the code is still correct.

#### Scenario: Password with semicolon
- **WHEN** the Wi-Fi password contains `;`
- **THEN** a `tip` hint with key `guideline.wifi.escaped` is returned

### Requirement: Downloads are never blocked
The system SHALL keep PNG and SVG download controls enabled regardless of the hints returned.

#### Scenario: Error present
- **WHEN** an `error` hint is shown
- **THEN** the user can still download PNG and SVG

### Requirement: Test-before-printing warning
Whenever at least one `error` hint is present, the system SHALL show a visible "Test this code with your phone before printing" warning adjacent to the download controls.

#### Scenario: Error appears and disappears
- **WHEN** the user lowers contrast until an error appears, then restores it
- **THEN** the warning is shown while the error exists and hidden after it is resolved

### Requirement: Localised, accessible hint panel
Hint messages SHALL be resolved from i18n keys via a message catalogue (English at launch). The hint panel MUST convey severity by text and icon, not colour alone, and announce changes to assistive technology without moving focus.

#### Scenario: Screen reader hears a new hint
- **WHEN** a new warning appears while the user edits colours
- **THEN** the hint text including its severity is announced politely
- **AND** keyboard focus stays in the colour input
