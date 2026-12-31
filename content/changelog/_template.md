---
# Required. Shown as the post title.
title: My Changelog Entry

# Optional. Defaults to the filename (without extension).
# Must be kebab-case and unique across all entries. This is the public URL:
#   https://sentry.io/changelog/<slug>
slug: my-changelog-entry

# Optional but recommended. One- or two-sentence summary used in listings,
# search, RSS, and social previews.
summary: A short description of what changed and why it matters.

# Optional. Absolute URL or path to the hero image.
image: https://example.com/hero.png

# Optional. Category tags.
categories:
  - Performance
  - Web

# Optional. Platform slugs to scope this entry (e.g. "javascript-react",
# "python-django"). Mirrors getsentry's broadcast targeting dropdown.
# Leave empty (or omit) to show to all platforms.
# Valid slugs are getsentry's platform list (GETTING_STARTED_DOCS_PLATFORMS).
platform:
  - javascript-react

# Optional. Controls the label pill in Sentry's "What's New" broadcast panel.
# Valid values: announcement, feature, sdk_update
# Defaults to "feature" (New Feature) when omitted or null.
# broadcastCategory: announcement

# Optional. Set to false to publish the entry on the changelog only, and keep
# it out of Sentry's "What's New" panel. Defaults to true.
# inProductWhatsNew: false

# Required. Publish date (YYYY-MM-DD). Controls ordering. The entry goes live
# when its pull request merges.
date: 2026-06-03

# Optional. The date (YYYY-MM-DD) you last changed what a live entry says.
# Search engines use it to visit the page again. Not shown on the site.
# updated: 2026-06-10

# Optional. Email of the author. Not shown on the site.
author: you@sentry.io
---

Write the body here as Markdown / MDX. Headings become the table of contents.

## What changed

- Bullet points work
- So do `code spans`, [links](https://sentry.io), and images

```ts
// fenced code blocks are syntax-highlighted
console.log("hello");
```
