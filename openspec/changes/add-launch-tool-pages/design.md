# Design: add-launch-tool-pages

## Context

`tool-pages` template, generator island and SEO layer exist. The build guard rejects non-draft pages that contain `TODO(human)`.

## Goals / Non-Goals

**Goals:** scaffolds the owner can fill in without touching code; a home page that works as the generic generator.

**Non-Goals:** writing any page body, choosing screenshots, homepage marketing sections.

## Decisions

1. **Home page is not part of the `tools` collection.** It has a different layout (type selector, directory) and no `tool` value; its human content lives in a singleton `pages/home.mdx` with the same placeholder convention and guard.
2. **Overlapping-intent pages (No Expiration, No Sign Up, URL, home)** share the URL generator but must differ in human content and title/description; the duplicate-metadata check from `seo-metadata` enforces distinct metadata, and the owner's content provides distinct substance. Risk of thin/duplicate content is noted below.
3. **Bulk page** has `tool: bulk`; until `add-bulk-generation` lands, the `bulk` tool renders a "coming soon" state that is never published because the page stays a draft.
4. **Agent-drafted titles/descriptions** are allowed because they are metadata, not body copy; they are flagged in the PR for owner approval.

## Risks / Trade-offs

- [Home, URL, No Expiration and No Sign Up pages compete for similar queries (cannibalisation)] → distinct H1/title targets per query; owner may decide to merge pages later using the redirect registry.
- [Scaffolds sit as drafts for a long time] → `openspec` task list and a build-log line listing draft pages keep them visible.
