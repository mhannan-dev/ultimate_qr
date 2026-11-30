# Spec Delta: qr-rendering

## Purpose

Turns a validated payload plus style options into a scannable QR code image on the user's device, and exports it as PNG or SVG without sending any data to a server.

## ADDED Requirements

### Requirement: Local-only rendering
The system SHALL render QR codes and produce export files entirely in the user's browser. Rendering and export MUST NOT send the payload, the logo or the generated image to any server or third party.

#### Scenario: No network traffic while generating
- **WHEN** the user generates and downloads a QR code with a logo
- **THEN** no network request made during generation or download contains the payload, the logo or the image

#### Scenario: Works offline after page load
- **WHEN** the network is disconnected after the tool page has loaded
- **THEN** the user can still generate and download PNG and SVG files

### Requirement: Colour options
The system SHALL let the user choose a foreground colour and a background colour (6-digit hex), defaulting to black `#000000` on white `#FFFFFF`.

#### Scenario: Custom colours applied
- **WHEN** the user sets foreground `#1A237E` and background `#FFF8E1`
- **THEN** the preview and both export formats use those colours

### Requirement: Dot and corner styles
The system SHALL offer dot styles (square, rounded, dots, classy, classy-rounded, extra-rounded), corner-square styles (square, dot, extra-rounded) and corner-dot styles (square, dot), defaulting to square for all.

#### Scenario: Style change updates the preview
- **WHEN** the user selects the `dots` dot style
- **THEN** the preview re-renders with circular modules
- **AND** the finder patterns keep their selected corner styles

### Requirement: Style presets
The system SHALL provide named style presets, each a fixed combination of colours and shapes, including at least `classic`, `rounded`, `dots` and `classy`. Selecting a preset MUST set all style fields, which the user can then adjust.

#### Scenario: Apply a preset
- **WHEN** the user selects the `rounded` preset
- **THEN** dot, corner-square and corner-dot styles change to the preset's values

### Requirement: Local logo upload
The system SHALL let the user add a logo from their device in PNG, JPEG, WebP or SVG format up to 2 MB. The logo MUST be read locally, placed in the centre with modules behind it cleared, and MUST NOT be uploaded.

#### Scenario: Valid logo
- **WHEN** the user selects a 300 KB PNG logo
- **THEN** the preview shows the logo centred on the code

#### Scenario: Unsupported or oversized file
- **WHEN** the user selects a 5 MB JPEG or a PDF file
- **THEN** the logo is not applied and an error message states the allowed formats and size

#### Scenario: Remove logo
- **WHEN** the user removes the logo
- **THEN** the preview re-renders without it and the logo data is discarded from memory

### Requirement: Error-correction level
The system SHALL let the user choose error-correction level L, M, Q or H, defaulting to M. Adding a logo MUST switch the level to H automatically; the user MAY override it afterwards.

#### Scenario: Logo forces level H
- **WHEN** the level is M and the user adds a logo
- **THEN** the level becomes H and the control shows H as selected

#### Scenario: Manual override after logo
- **WHEN** a logo is present and the user selects level Q
- **THEN** the code renders at level Q

### Requirement: Quiet zone always kept
Every preview and export SHALL include a quiet zone of at least 4 modules of background colour on all four sides. The user MAY enlarge the margin but MUST NOT be able to reduce it below 4 modules.

#### Scenario: Margin cannot go below four modules
- **WHEN** the user sets the margin to 1 module
- **THEN** the rendered code still has a 4-module quiet zone on every side

### Requirement: PNG export
The system SHALL export a PNG at a user-selected size between 256 and 4096 pixels square (default 1024), with the quiet zone included.

#### Scenario: Download a large PNG
- **WHEN** the user selects 2048 px and clicks "Download PNG"
- **THEN** a 2048×2048 PNG file is downloaded
- **AND** decoding the file returns the original payload

### Requirement: SVG export
The system SHALL export a standalone SVG file with a `viewBox`, the quiet zone included, and any logo embedded inline as a data URI so the file has no external references.

#### Scenario: Download SVG with logo
- **WHEN** the user adds a logo and clicks "Download SVG"
- **THEN** the downloaded SVG contains no external URLs
- **AND** decoding a rasterised copy of the file returns the original payload

### Requirement: Privacy-safe file names
Export file names SHALL be built only from the QR type and the current date (for example `qr-wifi-2027-01-15.png`) and MUST NOT contain any part of the payload.

#### Scenario: Wi-Fi download name
- **WHEN** the user downloads a Wi-Fi code on 2027-01-15 as PNG
- **THEN** the file is named `qr-wifi-2027-01-15.png`
- **AND** the name contains neither the SSID nor the password

### Requirement: Deterministic output
For identical payload and render options, the system SHALL produce byte-identical SVG output, and PNG output with identical pixels when rendered in the same browser engine.

#### Scenario: Render twice
- **WHEN** the same payload and options are rendered twice in one session
- **THEN** the two SVG strings are identical

### Requirement: Responsive preview
The preview SHALL update after input changes without blocking user input, so that interaction latency stays under 200 ms on a mid-range mobile device.

#### Scenario: Typing a URL
- **WHEN** the user types a URL one character at a time
- **THEN** each keystroke is reflected in the input field immediately
- **AND** the preview shows the latest valid payload within 300 ms of the last keystroke

### Requirement: Accessible preview
The preview image SHALL have a text alternative that names the QR type (for example "QR code for a Wi-Fi network") and MUST NOT expose payload secrets such as Wi-Fi passwords.

#### Scenario: Screen reader reads Wi-Fi preview
- **WHEN** a screen reader focuses the Wi-Fi preview
- **THEN** it announces "QR code for a Wi-Fi network" and not the password
