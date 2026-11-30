# Spec Delta: trust-pages

## Purpose

Provides the legal and trust pages (privacy, about, contact, terms, disclaimer) and the site-wide footer with the QR Code trademark notice, so users, advertisers and search engines can see who runs the site and how data is handled.

## ADDED Requirements

### Requirement: Trust page set
The site SHALL provide trust pages at `/privacy/`, `/about/`, `/contact/`, `/terms/` and `/disclaimer/`, each with a title, meta description and a visible "Last updated" date taken from its frontmatter.

#### Scenario: Privacy page published
- **WHEN** the privacy page is published with `updated: 2027-01-10`
- **THEN** `/privacy/` shows "Last updated" with 10 January 2027

### Requirement: Owner-written legal content
Trust page bodies SHALL be written by the owner. Scaffolds MUST contain only headings, `TODO(human)` placeholders and coverage checklists, start as drafts, and be subject to the unfinished-content build guard.

#### Scenario: Unfinished terms page
- **WHEN** the terms page is set to `draft: false` while it still contains `TODO(human)`
- **THEN** `pnpm build` fails and names the terms page

### Requirement: Privacy policy coverage
The privacy policy scaffold SHALL require sections on: in-browser processing (QR data, logos and CSV files never leave the device), cookieless analytics and the events collected, hosting and server logs, third-party links, advertising cookies (to be activated before ads run), contact for privacy requests and the effective date.

#### Scenario: Scaffold lists required sections
- **WHEN** a developer opens the privacy scaffold
- **THEN** it contains a placeholder heading for each required section

### Requirement: Disclaimer test-before-printing statement
The published disclaimer page SHALL state that users must test their QR code with at least one device before printing or distributing it, and the build MUST fail if a published disclaimer page lacks the phrase "test" together with "before printing".

#### Scenario: Disclaimer without the statement
- **WHEN** the disclaimer is published without the words "before printing"
- **THEN** `pnpm build` fails and names the disclaimer page

### Requirement: Contact without a server
The contact page SHALL offer an email link to the configured contact address and MUST NOT include a form that submits data to a server.

#### Scenario: Contact page
- **WHEN** a user opens `/contact/`
- **THEN** it shows a `mailto:` link to the configured address and contains no `<form>` element

### Requirement: Site footer with trademark notice
Every page SHALL render a footer containing links to all published trust pages and the exact text "QR Code is a registered trademark of DENSO WAVE INCORPORATED."

#### Scenario: Footer on a tool page
- **WHEN** a user views any published page
- **THEN** the footer shows the trademark notice and links to Privacy, About, Contact, Terms and Disclaimer

#### Scenario: Footer hides unpublished trust pages
- **WHEN** the terms page is still a draft
- **THEN** no footer link points to `/terms/`
