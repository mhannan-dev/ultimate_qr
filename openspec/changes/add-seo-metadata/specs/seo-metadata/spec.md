# Spec Delta: seo-metadata

## Purpose

Gives every published page correct, unique search and social metadata, structured data, a sitemap entry and stable URLs, enforced at build time.

## ADDED Requirements

### Requirement: Title template
Every page except the home page SHALL render its `<title>` as `<page title> | <Brand>`, where the brand name comes from site configuration. The home page SHALL use its own title without the suffix.

#### Scenario: Tool page title
- **WHEN** a tool page has title `Wi-Fi QR Code Generator` and the brand is `Acme QR`
- **THEN** the rendered `<title>` is `Wi-Fi QR Code Generator | Acme QR`

### Requirement: Unique titles and descriptions
The production build SHALL fail when two published pages have the same title or the same meta description, naming both pages.

#### Scenario: Duplicate description
- **WHEN** two non-draft pages share an identical description
- **THEN** `pnpm build` fails and lists both slugs

### Requirement: Canonical URL
Every published page SHALL include one canonical link with the absolute `https` production URL of the page, with a trailing slash and no query string or fragment.

#### Scenario: Canonical with query parameters
- **WHEN** the Wi-Fi page is requested as `/wifi-qr-code-generator/?utm_source=x`
- **THEN** its canonical link is `https://<domain>/wifi-qr-code-generator/`

### Requirement: Social card tags
Every published page SHALL include Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:image:width`, `og:image:height`, `og:type`, `og:site_name`) and Twitter (`twitter:card` = `summary_large_image`) tags, with `og:url` equal to the canonical URL.

#### Scenario: Shared link preview data
- **WHEN** a crawler reads a published tool page
- **THEN** it finds all listed tags and `og:image` points to an absolute URL of a 1200×630 image

### Requirement: Build-time Open Graph images
The build SHALL generate a 1200×630 PNG Open Graph image for each published page from its title and tool type, unless the page's frontmatter sets `ogImage`, in which case that image is used.

#### Scenario: Generated image
- **WHEN** a published page has no `ogImage`
- **THEN** the build output contains a 1200×630 PNG for that page and the page's `og:image` references it

#### Scenario: Override image
- **WHEN** a page sets `ogImage: /images/og/custom.png`
- **THEN** its `og:image` references that file and no image is generated for it

### Requirement: Structured data
Tool pages SHALL include JSON-LD `WebApplication` (free offer, price 0), and every page except the home page SHALL include a `BreadcrumbList`. A `FAQPage` block SHALL be included only when the page shows FAQ entries, and its questions and answers MUST match the visible FAQ exactly.

#### Scenario: Page with FAQ
- **WHEN** a tool page has two FAQ entries
- **THEN** its JSON-LD contains `WebApplication`, `BreadcrumbList` and a `FAQPage` with the same two questions and answers as the visible FAQ

#### Scenario: Page without FAQ
- **WHEN** a tool page has an empty FAQ list
- **THEN** its JSON-LD contains no `FAQPage`

### Requirement: Sitemap
The build SHALL produce `/sitemap.xml` listing the canonical URL of every published, indexable page with `lastmod` taken from the page's `updated` date, and MUST exclude draft, test, `noindex` and error pages.

#### Scenario: Draft excluded from sitemap
- **WHEN** a page is a draft
- **THEN** its URL does not appear in `sitemap.xml`

### Requirement: Robots file
The build SHALL produce `/robots.txt` that allows crawling of the production site and references the absolute sitemap URL.

#### Scenario: Robots content
- **WHEN** a crawler requests `/robots.txt` on production
- **THEN** it receives a file that allows all user agents and contains `Sitemap: https://<domain>/sitemap.xml`

### Requirement: Non-indexable utility pages
The 404 page and any test-only pages SHALL carry `<meta name="robots" content="noindex">`.

#### Scenario: 404 page
- **WHEN** a crawler reads the 404 page
- **THEN** it finds a `noindex` robots meta tag

### Requirement: Permanent redirects for changed slugs
The build SHALL generate a `_redirects` file with a 301 rule for every entry in the redirect registry, and MUST fail when a slug recorded as published no longer exists and has no redirect entry.

#### Scenario: Slug renamed with redirect
- **WHEN** `wifi-qr` is renamed to `wifi-qr-code-generator` and the registry maps the old slug to the new one
- **THEN** `_redirects` contains `/wifi-qr/ /wifi-qr-code-generator/ 301`

#### Scenario: Slug removed without redirect
- **WHEN** a previously published slug is removed and no redirect entry exists
- **THEN** `pnpm build` fails and names the missing slug
