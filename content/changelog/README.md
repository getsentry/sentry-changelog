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
3. A maintainer reviews and merges to `main`. The deploy publishes the entry if
   `published: true`.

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
published: true
date: 2026-06-03
---

## What changed

Body content here…
```

| Field        | Required | Notes                                                                 |
| ------------ | -------- | --------------------------------------------------------------------- |
| `title`      | yes      | Post title.                                                           |
| `slug`       | no       | Kebab-case, unique. Defaults to the filename. This is the public URL. |
| `id`         | no       | Only on entries from the old database. Do not change or copy it. New entries leave it out. |
| `summary`    | no\*     | Used in listings, search, RSS, and social previews. Recommended.     |
| `image`      | no       | Hero image URL or path.                                              |
| `categories` | no       | List of strings. New names need no setup.                            |
| `published`  | no       | Defaults to `false`. Set `true` to go live.                           |
| `date`       | if published | `YYYY-MM-DD`. Required when `published: true`. Controls ordering.    |
| `author`     | no       | Email of the author. Not shown on the site.                           |
| `platform`   | no       | List of Sentry platform slugs (e.g. `javascript-react`, `python-django`). Scopes getsentry broadcast targeting to matching orgs. Empty = all platforms. Valid slugs are getsentry's platform list (`GETTING_STARTED_DOCS_PLATFORMS`). |
| `broadcastCategory` | no | Controls the label pill in Sentry's "What's New" panel. One of: `announcement`, `feature`, `sdk_update`. Defaults to `feature` when omitted. |
| `deleted`    | no       | Set `true` to hide the entry while keeping the file as a record. |

Files starting with `_` (like `_template.md`) or `.` are ignored.

## Validate locally

```bash
pnpm changelog:validate
```

## Ids and "What's New"

getsentry copies each published entry into the "What's New" panel in Sentry
once an hour. It matches entries by their `id` in
[`/api/changelogs`](/README.md#api). Entries from the old database keep their
database `id` in frontmatter. New entries get an `id` from their slug.

- Do not change an `id`.
- Do not change the slug of a live entry without an `id`: its `id` changes too,
  and "What's New" shows it a second time. To rename it, first add
  `id: <its current id>` (from `/api/changelogs/<slug>`).

`categories.json` keeps the ids of the categories from the old database, so
old category filter links still work.
