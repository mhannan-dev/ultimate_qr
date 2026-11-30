# Spec Delta: tool-pages

## Purpose

Defines how individual QR tool landing pages are modelled, validated, routed and laid out, combining an interactive generator with human-written guidance.

## ADDED Requirements

### Requirement: Validated tool page frontmatter
Each tool page SHALL declare frontmatter validated at build time: `title` (1–65 chars), `description` (120–165 chars), `tool` (one supported QR type or `bulk`), optional `ogImage`, `updated` (date), `related` (existing tool page slugs), `faq` (list of question/answer pairs), `draft` (boolean, default false) and optional `toolOptions`. Invalid frontmatter MUST fail the build.

#### Scenario: Title too long
- **WHEN** a page's title has 70 characters
- **THEN** `pnpm build` fails and names the file and the `title` field

#### Scenario: Unknown related page
- **WHEN** a page lists `related: [does-not-exist]`
- **THEN** `pnpm build` fails and names the missing reference

#### Scenario: Description too short
- **WHEN** a page's description has 90 characters
- **THEN** `pnpm build` fails and names the `description` field

### Requirement: One route per tool page
The system SHALL publish every non-draft tool page at `/<slug>/`, where the slug is the content file name in kebab-case.

#### Scenario: Wi-Fi page route
- **WHEN** the file `wifi-qr-code-generator.mdx` exists with `draft: false`
- **THEN** the production build contains `/wifi-qr-code-generator/index.html`

### Requirement: Draft pages excluded
Pages with `draft: true` MUST NOT be emitted by the production build and MUST NOT appear in navigation, related-tools blocks or the sitemap.

#### Scenario: Draft page
- **WHEN** a page has `draft: true`
- **THEN** the production build contains no HTML file for its slug
- **AND** no other page links to it

### Requirement: Unfinished pages cannot be published
The production build SHALL fail if any non-draft page still contains a `TODO(human)` marker.

#### Scenario: Placeholder left in a published page
- **WHEN** a page has `draft: false` and its body contains `TODO(human)`
- **THEN** `pnpm build` fails and names the page

### Requirement: Human content structure
The tool page template SHALL provide, in order, placeholder sections for: introduction, step-by-step guide with screenshots, real use cases, own test results, troubleshooting and FAQ. Placeholders MUST be marked `{/* TODO(human): … */}` and MUST NOT contain generated marketing or article text.

#### Scenario: New page from template
- **WHEN** a developer creates a page from the template
- **THEN** the body contains the six placeholder sections in order, each with a `TODO(human)` marker
- **AND** contains no prose other than headings and placeholder instructions

### Requirement: Generator above the fold
Each tool page SHALL render, before the human content, an interactive generator configured for the page's `tool` type, including input form, preview, style options, logo option, guideline hints and PNG/SVG download.

#### Scenario: Wi-Fi tool page
- **WHEN** a user opens a page with `tool: wifi`
- **THEN** the generator shows SSID, password, security type and hidden-network fields
- **AND** entering valid values shows a preview that downloads as a decodable PNG

### Requirement: Inline input validation
The generator SHALL show validation errors next to the affected field, linked to it for assistive technology, after the field loses focus or on download attempt, and MUST NOT show a preview for invalid input.

#### Scenario: Invalid email
- **WHEN** the user types `info@` into the email field and leaves the field
- **THEN** an error message is shown below the field and announced by screen readers
- **AND** the preview shows an empty state instead of a code

### Requirement: JavaScript only for the tool
Tool pages SHALL render all text content, headings, FAQ and related links as static HTML that is readable without JavaScript, and MUST load client JavaScript only for the interactive generator.

#### Scenario: JavaScript disabled
- **WHEN** a tool page is loaded with JavaScript disabled
- **THEN** the heading, human content, FAQ and related tools are visible
- **AND** the generator area shows a message that the generator needs JavaScript

### Requirement: Visible FAQ from frontmatter
Each tool page SHALL render the `faq` entries from its frontmatter as visible question and answer content, and render no FAQ section when the list is empty.

#### Scenario: Page with two FAQs
- **WHEN** a page's frontmatter contains two FAQ entries
- **THEN** both questions and answers are visible on the page

### Requirement: Related tools block
Each tool page SHALL render a "Related tools" block linking to the non-draft pages in its `related` list, using their titles as link text, and render nothing when none remain.

#### Scenario: Related draft page is hidden
- **WHEN** page A lists B and C as related and C is a draft
- **THEN** page A's related block links only to B

### Requirement: Accessible, responsive layout
The site layout SHALL meet WCAG 2.2 AA, provide a skip-to-content link, work from 320 px wide without horizontal scrolling, and follow the system light/dark colour scheme.

#### Scenario: Dark mode
- **WHEN** the operating system prefers a dark colour scheme
- **THEN** the page renders with the dark theme and all text meets AA contrast

#### Scenario: Keyboard user
- **WHEN** a keyboard user presses Tab on page load
- **THEN** the first focused element is a visible "Skip to content" link
