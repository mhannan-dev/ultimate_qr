# Spec Delta: tool-pages

## ADDED Requirements

### Requirement: Launch tool page set
The site SHALL contain tool pages with these slugs and tool types: `url-qr-code-generator` (url), `wifi-qr-code-generator` (wifi), `whatsapp-qr-code-generator` (whatsapp), `vcard-qr-code-generator` (vcard), `google-form-qr-code-generator` (google-form), `upi-qr-code-generator` (upi), `qr-code-generator-no-expiration` (url), `qr-code-generator-no-sign-up` (url), `bulk-qr-code-generator` (bulk), `qr-code-generator-with-logo` (url).

#### Scenario: All launch pages present
- **WHEN** the content collection is loaded
- **THEN** it contains an entry for each of the ten slugs with the listed tool type

#### Scenario: With Logo page opens the logo panel
- **WHEN** a user opens the published `qr-code-generator-with-logo` page
- **THEN** the generator shows the logo upload panel expanded

### Requirement: Scaffolds start as drafts
Launch page scaffolds SHALL be created with `draft: true` and bodies containing only headings and `TODO(human)` placeholders, so that no page is published until the owner has written its content and set `draft: false`.

#### Scenario: Fresh scaffold is not published
- **WHEN** the production build runs before the owner edits a scaffold
- **THEN** the build succeeds and emits no HTML for that scaffold

### Requirement: Home page generator
The home page SHALL show, above the fold, a generator with a QR type selector covering every single-code QR type, defaulting to URL.

#### Scenario: Switch type on the home page
- **WHEN** a user on the home page selects Wi-Fi in the type selector
- **THEN** the Wi-Fi form replaces the URL form
- **AND** entering valid values produces a decodable Wi-Fi code

### Requirement: Home page tool directory
The home page SHALL link to every published tool page using its title as link text, and MUST NOT link to drafts.

#### Scenario: Newly published page appears
- **WHEN** the owner sets the Wi-Fi page to `draft: false` with completed content
- **THEN** the next build's home page links to `/wifi-qr-code-generator/`

### Requirement: Honest positioning microcopy
Every generator SHALL display the statements "Free forever", "No sign-up" and "Static codes never expire" near the download controls, and the site MUST NOT require an account, email address or payment for any static code feature.

#### Scenario: Download without account
- **WHEN** a first-time visitor generates and downloads a code
- **THEN** no sign-up, email or payment prompt is shown at any step
