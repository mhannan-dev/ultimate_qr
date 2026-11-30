# Spec Delta: sharing

## Purpose

Lets users share a tool page link or their own generated QR image from the site, without third-party scripts and without leaking QR payload content.

## ADDED Requirements

### Requirement: Native share on supporting devices
When the browser supports the Web Share API, the system SHALL offer a Share action that shares the page's title and canonical URL, and, when file sharing is supported and a valid code exists, an option to share the generated PNG as a file.

#### Scenario: Share page link on mobile
- **WHEN** a user on a phone with Web Share support taps "Share this tool"
- **THEN** the native share sheet opens with the page title and canonical URL

#### Scenario: Share generated image
- **WHEN** the user taps "Share image" after generating a code
- **THEN** the native share sheet opens with a PNG file named by the privacy-safe file-name rule

### Requirement: Fallback share links
When Web Share is unavailable, the system SHALL show plain links for WhatsApp, Facebook, X and LinkedIn that open the network's own share URL in a new tab with `rel="noopener noreferrer"`, plus a "Copy link" button.

#### Scenario: Desktop share to LinkedIn
- **WHEN** a desktop user clicks the LinkedIn link
- **THEN** a new tab opens `https://www.linkedin.com/sharing/share-offsite/?url=` followed by the encoded canonical page URL

#### Scenario: Copy link
- **WHEN** the user clicks "Copy link"
- **THEN** the canonical page URL is copied to the clipboard and a confirmation is announced

### Requirement: No third-party share code
Sharing MUST NOT load any third-party script, iframe, pixel or SDK, and MUST NOT contact any social network until the user activates a share link.

#### Scenario: Page load
- **WHEN** a tool page loads
- **THEN** no request is made to any social network domain

### Requirement: Payload never in shared text or links
Shared text and URLs SHALL contain only the page title and the canonical page URL, and MUST NOT include any QR payload content, form values or query parameters derived from them.

#### Scenario: Share after entering Wi-Fi details
- **WHEN** a user who has entered an SSID and password shares the page link
- **THEN** the shared URL is the canonical page URL and contains neither the SSID nor the password

### Requirement: Sensitive image share notice
Before sharing a generated image for Wi-Fi, vCard or UPI codes, the system SHALL tell the user that anyone who scans the image can read its contents and require confirmation.

#### Scenario: Sharing a Wi-Fi code image
- **WHEN** the user taps "Share image" for a Wi-Fi code
- **THEN** a notice states that the image contains the network password
- **AND** the share sheet opens only after the user confirms
