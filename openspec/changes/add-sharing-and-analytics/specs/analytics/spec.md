# Spec Delta: analytics

## Purpose

Measures page views and a fixed set of product events without cookies, persistent identifiers or any QR payload content, so the owner can make product decisions while keeping the privacy promise.

## ADDED Requirements

### Requirement: Cookieless measurement
Analytics SHALL NOT set cookies or write identifiers to `localStorage`, `sessionStorage` or IndexedDB, and MUST NOT require a consent banner.

#### Scenario: Full visit leaves no identifiers
- **WHEN** a user visits three pages, generates and downloads a code
- **THEN** the browser holds no cookies and no storage entries created by analytics

### Requirement: Page views
The system SHALL record page views using Cloudflare Web Analytics, and MUST NOT load any other third-party analytics script.

#### Scenario: Page view recorded
- **WHEN** a user loads a published page in production
- **THEN** the Cloudflare Web Analytics beacon is the only third-party script requested

### Requirement: Event catalogue
The system SHALL send only these events with only these properties: `tool_view` (tool), `qr_generate` (tool), `qr_download` (tool, format: png|svg|zip), `bulk_run` (tool, rows bucket: 1-10|11-25|26-50), `share` (channel: native|native_image|whatsapp|facebook|x|linkedin|copy), `waitlist_click` (source). Any other event name or property MUST be dropped before sending.

#### Scenario: Unknown property dropped
- **WHEN** code calls the analytics client with `qr_download` and an extra property `payload`
- **THEN** the sent event contains only `tool` and `format`

#### Scenario: Bulk bucket
- **WHEN** a bulk run produces 37 codes
- **THEN** a `bulk_run` event is sent with rows bucket `26-50`

### Requirement: No personal or payload data in events
Events MUST NOT contain QR payload content, URLs entered by the user, Wi-Fi credentials, contact details, file names, file contents, IP-derived identifiers or free text.

#### Scenario: Wi-Fi download event
- **WHEN** a user downloads a Wi-Fi code as SVG
- **THEN** the event sent is `qr_download` with tool `wifi` and format `svg` and nothing else

### Requirement: Generate event counting
The system SHALL send `qr_generate` at most once per page view per QR type, when the first valid preview for that type is shown.

#### Scenario: Typing a long URL
- **WHEN** the user types a 40-character URL producing many valid previews
- **THEN** exactly one `qr_generate` event is sent for tool `url` on that page view

### Requirement: Analytics never affects the tool
Analytics failures, blocking by extensions or network errors SHALL NOT change tool behaviour, show errors to the user or delay generation and downloads.

#### Scenario: Endpoint blocked
- **WHEN** an ad blocker blocks the event endpoint
- **THEN** generating and downloading work normally and no error is shown
