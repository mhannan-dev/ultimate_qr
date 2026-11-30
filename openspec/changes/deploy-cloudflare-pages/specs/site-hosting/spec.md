# Spec Delta: site-hosting

## Purpose

Defines how the static site is served in production and in previews: domains, HTTPS, security headers, caching, redirects and search-engine indexing rules.

## ADDED Requirements

### Requirement: Canonical HTTPS host
Production SHALL be served only over HTTPS on the apex custom domain. Requests over HTTP, to the `www` host, or to the production `*.pages.dev` host MUST receive a 301 redirect to the same path on the apex domain.

#### Scenario: www request
- **WHEN** a browser requests `http://www.<domain>/wifi-qr-code-generator/`
- **THEN** it receives a 301 to `https://<domain>/wifi-qr-code-generator/`

### Requirement: Preview deployments not indexed
Every pull request SHALL get a preview deployment, and every preview response MUST include `X-Robots-Tag: noindex`.

#### Scenario: Preview URL crawled
- **WHEN** a crawler requests a page on a preview deployment
- **THEN** the response includes `X-Robots-Tag: noindex`

### Requirement: Content Security Policy
Every HTML response SHALL include a Content-Security-Policy that allows scripts, styles, workers, images and connections only from the site's own origin, inline `data:`/`blob:` images and workers needed for logos and bulk generation, and the Cloudflare Web Analytics beacon; it MUST set `object-src 'none'`, `base-uri 'self'` and `frame-ancestors 'none'`.

#### Scenario: Script from unknown origin
- **WHEN** a page tries to load a script from an origin not in the policy
- **THEN** the browser blocks it and the request is not made

#### Scenario: Tool works under the policy
- **WHEN** the full E2E suite runs against a deployment
- **THEN** no CSP violation is reported

### Requirement: Transport and browser security headers
Every response SHALL include `Strict-Transport-Security: max-age=31536000; includeSubDomains`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, and a `Permissions-Policy` disabling camera, microphone, geolocation and payment.

#### Scenario: Header check
- **WHEN** `curl -I https://<domain>/` is run
- **THEN** the response contains all four headers with the specified values

### Requirement: Cache rules
Fingerprinted static assets SHALL be served with `Cache-Control: public, max-age=31536000, immutable`, and HTML documents with a policy that requires revalidation so new deployments are visible immediately.

#### Scenario: New deployment
- **WHEN** a new version is deployed
- **THEN** the next page load receives the new HTML without a hard refresh

### Requirement: Redirect file deployed
The production deployment SHALL serve the build-generated `_redirects` rules as 301 responses.

#### Scenario: Old slug requested
- **WHEN** a browser requests an old slug listed in the redirect registry
- **THEN** it receives a 301 to the new slug

### Requirement: Rollback
The owner SHALL be able to restore the previous production deployment without a rebuild, following a documented procedure.

#### Scenario: Bad deploy
- **WHEN** a production deployment breaks the generator
- **THEN** following `docs/deploy.md` restores the previous deployment within 5 minutes
