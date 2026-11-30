# Spec Delta: qr-encoding

## Purpose

Converts structured user input for each supported QR code type into a standards-conformant payload string, and validates that input, entirely on the user's device.

## ADDED Requirements

### Requirement: Validation result with field-level error codes
Every payload builder SHALL validate its input before encoding and return either a payload string or a list of errors. Each error MUST name the input field and a stable error code that can be used as an i18n message key. A builder MUST NOT throw for invalid user input.

#### Scenario: Invalid input returns coded errors
- **WHEN** the Wi-Fi builder receives an empty SSID
- **THEN** the result is a failure containing an error with field `ssid` and code `wifi.ssid.required`
- **AND** no payload string is returned

#### Scenario: Valid input returns a payload
- **WHEN** the text builder receives `Hello`
- **THEN** the result is a success with payload `Hello`

### Requirement: Deterministic, local encoding
Payload builders SHALL be pure: identical input MUST always produce an identical payload string, and encoding MUST NOT perform network requests or read device state other than the input.

#### Scenario: Same input twice
- **WHEN** the vCard builder is called twice with the same input
- **THEN** both payload strings are byte-identical

### Requirement: Payload capacity limit
The system SHALL reject a payload whose UTF-8 byte length exceeds the QR maximum for the requested error-correction level (L 2953, M 2331, Q 1663, H 1273 bytes), with error code `payload.too_long` that reports the byte length and the limit.

#### Scenario: Text too long for level H
- **WHEN** a 1,300-byte text is encoded with error-correction level H
- **THEN** the result is a failure with code `payload.too_long`, length 1300 and limit 1273

### Requirement: URL payload
The URL builder SHALL trim whitespace, prepend `https://` when no scheme is given, accept only `http` and `https` schemes, and require a host. It MUST reject other schemes such as `javascript:`, `data:` and `file:`.

#### Scenario: Missing scheme
- **WHEN** the user enters `example.com/menu`
- **THEN** the payload is `https://example.com/menu`

#### Scenario: Dangerous scheme
- **WHEN** the user enters `javascript:alert(1)`
- **THEN** the result is a failure with code `url.scheme.unsupported`

#### Scenario: Plain http is allowed
- **WHEN** the user enters `http://example.com`
- **THEN** the payload is `http://example.com`

### Requirement: Plain text payload
The text builder SHALL encode any non-empty text unchanged as UTF-8, preserving line breaks and non-Latin characters.

#### Scenario: Unicode text
- **WHEN** the user enters `Grüße 👋`
- **THEN** the payload is `Grüße 👋`

#### Scenario: Empty text
- **WHEN** the user enters only whitespace
- **THEN** the result is a failure with code `text.required`

### Requirement: Wi-Fi payload
The Wi-Fi builder SHALL produce `WIFI:T:<WPA|WEP|nopass>;S:<ssid>;P:<password>;H:<true|false>;;`, omitting the `P` field when security is `nopass`. SSID MUST be 1–32 bytes. WPA passwords MUST be 8–63 characters or 64 hex digits; WEP keys MUST be 5 or 13 characters or 10 or 26 hex digits.

#### Scenario: WPA network
- **WHEN** the user enters SSID `Cafe`, password `secret123`, security WPA, not hidden
- **THEN** the payload is `WIFI:T:WPA;S:Cafe;P:secret123;H:false;;`

#### Scenario: Open network
- **WHEN** the user enters SSID `Guest`, security nopass, hidden
- **THEN** the payload is `WIFI:T:nopass;S:Guest;H:true;;`

#### Scenario: WPA password too short
- **WHEN** the user enters a WPA password of 7 characters
- **THEN** the result is a failure with code `wifi.password.wpa_length`

### Requirement: Wi-Fi payload escaping
The system SHALL escape the characters `\`, `;`, `,`, `:` and `"` in Wi-Fi SSID and password fields with a preceding backslash, escaping the backslash first.

#### Scenario: Password contains a semicolon
- **WHEN** the user enters the password `ab;cd1234`
- **THEN** the encoded payload contains `P:ab\;cd1234;`
- **AND** a decoded scan of the generated QR returns the payload with the escaped password, which a Wi-Fi parser unescapes to `ab;cd1234`

#### Scenario: SSID contains every special character
- **WHEN** the user enters the SSID `a\b;c,d:e"f`
- **THEN** the encoded payload contains `S:a\\b\;c\,d\:e\"f;`

### Requirement: WhatsApp payload
The WhatsApp builder SHALL produce `https://wa.me/<digits>` with an optional `?text=<percent-encoded message>`. It MUST strip `+`, spaces, dashes, dots and parentheses from the number and require 7–15 digits in international format without a leading zero.

#### Scenario: Number with formatting and message
- **WHEN** the user enters number `+49 (151) 234-5678` and message `Hi there`
- **THEN** the payload is `https://wa.me/491512345678?text=Hi%20there`

#### Scenario: Number without message
- **WHEN** the user enters number `+14155550100` and no message
- **THEN** the payload is `https://wa.me/14155550100`

#### Scenario: National number with leading zero
- **WHEN** the user enters `0151 2345678`
- **THEN** the result is a failure with code `whatsapp.number.international`

### Requirement: vCard payload
The vCard builder SHALL produce a vCard 3.0 (`BEGIN:VCARD`, `VERSION:3.0`, `N`, `FN`, optional `ORG`, `TITLE`, `TEL;TYPE=…`, `EMAIL`, `URL`, `ADR`, `NOTE`, `END:VCARD`) with CRLF line endings, omitting empty fields. A first name, last name or organisation MUST be present.

#### Scenario: Minimal contact
- **WHEN** the user enters first name `Ada` and last name `Lovelace` only
- **THEN** the payload is `BEGIN:VCARD\r\nVERSION:3.0\r\nN:Lovelace;Ada;;;\r\nFN:Ada Lovelace\r\nEND:VCARD`

#### Scenario: No name and no organisation
- **WHEN** the user enters only a phone number
- **THEN** the result is a failure with code `vcard.name.required`

### Requirement: vCard value escaping
The vCard builder SHALL escape `\`, `,` and `;` with a backslash and encode line breaks as `\n` in all text values.

#### Scenario: Organisation with comma and newline in note
- **WHEN** the user enters organisation `Smith, Jones & Co` and note `Line 1` + newline + `Line 2`
- **THEN** the payload contains `ORG:Smith\, Jones & Co` and `NOTE:Line 1\nLine 2`

### Requirement: Email payload
The email builder SHALL produce `mailto:<address>` with optional `subject` and `body` query parameters percent-encoded per RFC 6068 (spaces as `%20`, line breaks as `%0D%0A`). The address MUST be a syntactically valid email address.

#### Scenario: Address with subject
- **WHEN** the user enters address `info@example.com` and subject `Table booking`
- **THEN** the payload is `mailto:info@example.com?subject=Table%20booking`

#### Scenario: Invalid address
- **WHEN** the user enters `info@`
- **THEN** the result is a failure with code `email.address.invalid`

### Requirement: SMS payload
The SMS builder SHALL produce `SMSTO:<number>:<message>`, where the number keeps an optional leading `+` and digits only, and the message is optional.

#### Scenario: SMS with message
- **WHEN** the user enters number `+1 415 555 0100` and message `STOP`
- **THEN** the payload is `SMSTO:+14155550100:STOP`

### Requirement: Phone payload
The phone builder SHALL produce `tel:<number>` with an optional leading `+` and digits only, requiring 3–15 digits.

#### Scenario: Formatted phone number
- **WHEN** the user enters `+44 20 7946 0958`
- **THEN** the payload is `tel:+442079460958`

### Requirement: Geo location payload
The geo builder SHALL produce `geo:<latitude>,<longitude>` with at most 6 decimal places, requiring latitude in [-90, 90] and longitude in [-180, 180].

#### Scenario: Valid coordinates
- **WHEN** the user enters latitude `48.8583701` and longitude `2.2944813`
- **THEN** the payload is `geo:48.85837,2.294481`

#### Scenario: Latitude out of range
- **WHEN** the user enters latitude `91`
- **THEN** the result is a failure with code `geo.latitude.range`

### Requirement: Calendar event payload
The event builder SHALL produce an iCalendar `BEGIN:VEVENT … END:VEVENT` block with CRLF line endings containing `SUMMARY`, `DTSTART`, `DTEND` and optional `LOCATION` and `DESCRIPTION`, escaping text as in iCalendar. Timed events MUST be in UTC (`YYYYMMDDTHHMMSSZ`); all-day events MUST use `VALUE=DATE`. End MUST be after start.

#### Scenario: Timed event entered in local time
- **WHEN** the user in time zone Europe/Berlin enters title `Launch`, start 2027-01-15 10:00, end 2027-01-15 11:00
- **THEN** the payload contains `DTSTART:20270115T090000Z` and `DTEND:20270115T100000Z`

#### Scenario: All-day event
- **WHEN** the user enters an all-day event on 2027-01-15
- **THEN** the payload contains `DTSTART;VALUE=DATE:20270115` and `DTEND;VALUE=DATE:20270116`

#### Scenario: End before start
- **WHEN** the end time is earlier than the start time
- **THEN** the result is a failure with code `event.end.before_start`

### Requirement: Google Form payload
The Google Form builder SHALL accept only `https` URLs whose host is `docs.google.com` with a path starting `/forms/`, or whose host is `forms.gle`, and encode them as a URL payload.

#### Scenario: Valid form link
- **WHEN** the user enters `https://forms.gle/AbC123`
- **THEN** the payload is `https://forms.gle/AbC123`

#### Scenario: Non-form Google link
- **WHEN** the user enters `https://docs.google.com/document/d/xyz`
- **THEN** the result is a failure with code `gform.url.not_form`

### Requirement: UPI payment payload
The UPI builder SHALL produce `upi://pay?pa=<vpa>&pn=<payee name>&am=<amount>&cu=INR&tn=<note>` with percent-encoded values, omitting `am` and `tn` when empty. The VPA MUST match `<handle>@<provider>`; payee name is required; amount, when given, MUST be greater than 0 with at most 2 decimals.

#### Scenario: Payment with amount
- **WHEN** the user enters VPA `shop@okaxis`, name `Ravi Store`, amount `149.5`, note `Order 12`
- **THEN** the payload is `upi://pay?pa=shop@okaxis&pn=Ravi%20Store&am=149.50&cu=INR&tn=Order%2012`

#### Scenario: Open amount
- **WHEN** the user leaves the amount empty
- **THEN** the payload does not contain `am=`

#### Scenario: Amount with three decimals
- **WHEN** the user enters amount `10.555`
- **THEN** the result is a failure with code `upi.amount.format`
