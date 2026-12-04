---
title: Snapshots is now in Open Beta
slug: snapshots-is-now-in-open-beta
id: we0ml3wf3smwb5i1v2i2lmzs
summary: Get screenshot diffing in CI to catch unintended visual changes. Works for any platform with a frontend.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/Snapshot_hero-00yY3r6NqILsCrobZOmw4gDOx9Hf7s.jpeg
categories:
  - CI
  - FRONTEND
  - MOBILE
published: true
date: '2026-06-15T22:56:27.673Z'
author: steve.zegalia@sentry.io
---

Snapshots (now in Open Beta) catches unintended visual changes on every pull request, and works on any platform with a frontend. In Sentry Snapshots, you upload screenshots, we diff them, then post in the PR if there are any diffs. You can then jump into the UX to see what exactly those changes are so you can ensure you application looks as expected in different themes, languages, or viewports. Agents can also access diffs locally or via [Sentry's MCP server](https://mcp.sentry.dev/) to review or fix. 

![CleanShot 2026-06-10 at 11.57.53.gif](https://cslswue7zohm4cat.public.blob.vercel-storage.com/CleanShot%202026-06-10%20at%2011.57.53-4rhvtlihxXQJOcy6y8VxcgrsPCVhsh.gif)

There are recommended workflows for [iOS](https://docs.sentry.io/platforms/apple/snapshots/#generate-snapshots-from-previews-recommended) and [Android](https://docs.sentry.io/platforms/android/snapshots/#generate-snapshots-from-compose-previews-recommended) to go from Previews to Screenshots. You can use Snapshots on any platform with a frontend. Check out the [blog post](https://blog.sentry.io/snapshots-available-beta/) or [docs](https://docs.sentry.io/product/snapshots/) for more.
