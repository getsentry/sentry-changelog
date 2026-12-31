# Authoring changelog entries via pull request

Every changelog entry is a Markdown file in this directory. To add or change
an entry, open a pull request.

## How it works

1. Add a Markdown file to `content/changelog/`, e.g.
   `2026-06-improved-traces.md`. Copy [`_template.md`](./_template.md) as a
   starting point.
2. Open a pull request. CI validates the frontmatter of every entry and fails
   with a clear message if something is wrong. Open the Vercel preview to review
   the entry before merging: it shows the site exactly as it will be live.
3. A maintainer reviews and merges to `main`. The deploy publishes the entry.
   Every entry on `main` is live, so keep a draft in an open pull request.

Editing an existing entry is the same flow: change the file and open a PR.

## File format

Each file is YAML frontmatter followed by a Markdown/MDX body:

```markdown
---
title: Improved Traces
slug: improved-traces
summary: Traces now load 2x faster and show span details inline.
categories:
  - Performance
date: 2026-06-03
---

## What changed

Body content here…
```

| Field        | Required | Notes                                                                 |
| ------------ | -------- | --------------------------------------------------------------------- |
| `title`      | yes      | Post title.                                                           |
| `slug`       | no       | Kebab-case, unique. Defaults to the filename. This is the public URL. |
| `summary`    | no\*     | Used in listings, search, RSS, and social previews. Recommended.     |
| `image`      | no       | Hero image URL or path.                                              |
| `categories` | no       | List of strings. New names need no setup.                            |
| `date`       | yes      | `YYYY-MM-DD`. Controls ordering.                                      |
| `updated`    | no       | `YYYY-MM-DD`. Set it when you change what a live entry says, not for a typo. Search engines use it to visit the page again. Not shown on the site. |
| `author`     | no       | Email of the author. Not shown on the site.                           |
| `platform`   | no       | List of Sentry platform slugs (e.g. `javascript-react`, `python-django`). Scopes getsentry broadcast targeting to matching orgs. Empty = all platforms. Valid slugs are getsentry's platform list (`GETTING_STARTED_DOCS_PLATFORMS`). |
| `broadcastCategory` | no | Controls the label pill in Sentry's "What's New" panel. One of: `announcement`, `feature`, `sdk_update`. Defaults to `feature` when omitted. |
| `inProductWhatsNew`   | no       | `false` keeps the entry out of Sentry's "What's New" panel; it is still on the changelog site and RSS. Defaults to `true`. |

Files starting with `_` (like `_template.md`) or `.` are ignored.

## Validate locally

```bash
pnpm changelog:validate
```

## Ids and "What's New"

getsentry copies each entry into the "What's New" panel in Sentry
once an hour. It matches entries by their `id` in
[`/api/changelogs`](/README.md#api), so an entry's `id` must never change.

- Entries from the old database keep their database id, from
  [`legacy-ids.json`](./legacy-ids.json) (slug to id). Newer entries get an id
  from a hash of their slug.
- If you rename the slug of an old entry, rename its key in `legacy-ids.json`
  too. Validation fails until you do.
- Do not rename the slug of a newer entry after it is live: its id changes, and
  "What's New" shows it a second time. If you must, add the new slug to
  `legacy-ids.json` with the old id (from `/api/changelogs/<old-slug>`).

Set `inProductWhatsNew: false` before the entry merges to keep it out of "What's New".
Such entries are left out of `/api/changelogs`, so getsentry never sees them.
If getsentry already copied the entry, setting the flag later does not remove
the broadcast: a Sentry admin must deactivate it.

`legacy-ids.json` also keeps the ids of the old categories, so old category
filter links still work.
