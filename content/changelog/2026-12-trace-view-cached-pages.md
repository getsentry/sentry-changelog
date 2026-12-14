---
title: 'Trace view: Cached pages and cache lifecycle'
slug: trace-view-cached-pages-cache-lifecycle
summary: The trace view now shows when a page was rendered earlier and reused, and links each cache hit to the request that filled it.
categories:
  - Tracing
  - SDK
platform:
  - javascript-nextjs
  - javascript-sveltekit
  - javascript-nuxt
  - javascript-astro
broadcastCategory: feature
date: 2026-12-14
author: sigrid.huemer@sentry.io
---

The trace view now shows when a page was rendered earlier and reused, and where its server spans are. A new **Cache lifecycle** section links each cache hit to the request that filled it.

## Cached and prerendered pages

Until now, a page that your server rendered earlier had no server spans in its trace, as if instrumentation was missing. Examples are ISR pages, prerendered pages and Next.js Cache Components shells.

Now the waterfall has a **Static page** or **Static part** row under the document request.

![The trace waterfall with a Static part row under the document request, marked as rendered earlier and not on this timeline](/img/changelog/2026-12-trace-static-row.png)

Select the row to open the **Server rendering** section. It shows the part rendered earlier and reused, and the part rendered for this page load. **Open trace** opens the trace of the earlier render. A page prerendered during the build shows no linked trace, because the build sends no spans.

![The Server rendering section of a partially static page, with the static part rendered earlier and reused, and the dynamic part rendered for this page load](/img/changelog/2026-12-server-rendering.png)

To find these page loads, search for [`has:page.server_rendering.type`](https://sentry.io/orgredirect/organizations/:orgslug/explore/traces/?query=has%3Apage.server_rendering.type) in Trace Explorer.

## Cache lifecycle

A `cache.get` or `cache.put` span shows a timeline of the cache entry, from **Cache filled** to **Expires**. For a hit, **Open origin span** opens the span that filled the entry. `@sentry/nextjs` records these spans for `'use cache'` functions.

![The Cache lifecycle section of a cache hit, with the time the entry was filled and the request that filled it](/img/changelog/2026-12-cache-lifecycle.png)

To find cache hits, search for [`span.op:cache.get cache.hit:true`](https://sentry.io/orgredirect/organizations/:orgslug/explore/traces/?query=span.op%3Acache.get%20cache.hit%3Atrue).

## Get it

Upgrade the Sentry SDK to [11.15.0](https://github.com/getsentry/sentry-javascript/releases/tag/11.15.0) or later. You do not need to change your code.

See the Next.js docs for [pageloads of cached pages](https://docs.sentry.io/platforms/javascript/guides/nextjs/tracing/#pageloads-of-cached-pages) and [`'use cache'` spans](https://docs.sentry.io/platforms/javascript/guides/nextjs/tracing/#use-cache-spans). To learn why `'use cache'` may not cache on Vercel, read our [blog post](https://blog.sentry.io/nextjs-use-cache/).
