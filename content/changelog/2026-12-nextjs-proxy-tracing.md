---
title: 'Next.js: One trace from proxy to page load'
slug: nextjs-proxy-one-trace
summary: Requests through a Next.js proxy (middleware) now stay in one trace, from the proxy to the server render to the browser page load, and the proxy span is named after the route.
categories:
  - Tracing
  - SDK
platform:
  - javascript-nextjs
broadcastCategory: feature
date: 2026-12-21
author: charly.gomez@sentry.io
---

Your `proxy.ts` (or `middleware.ts`) runs first on almost every request, but in Sentry it always looked like a separate request. Now the proxy, the server render and the browser page load show up together in one trace.

## One trace instead of two

Since Next.js 16.4.3, Next.js passes the trace from the proxy to the render in a way the SDK did not read, so the proxy and the render ended up in two separate traces. This happened with `next start`, and on Vercel, where the proxy runs on its own.

Now a request that comes in without a trace, such as a page load, gets one trace. If the request already brings a trace from another service, the proxy and the render continue that trace, as before.

The trace view also shows a page load in the order it happened: the page load is at the top, and the proxy and the server render are together under the browser request that triggered them.

![A trace with the page load at the root, and the proxy span middleware GET /users/[id] and the server render under the browser request](/img/changelog/2026-12-nextjs-proxy-one-trace.png)

## Proxy spans named after the route

Every GET request through the proxy used to show up as just `middleware GET`. Now the proxy span is named after the route of the request, for example `middleware GET /users/[id]`.

- **Sampling rules on routes work again.** The trace's sampling context carries the route name instead of `middleware GET`.
- **Cleaner grouping.** `middleware GET` is no longer written to `http.route`, and proxy spans always have the `middleware` op.
- **Proxy runs and renders stay apart.** The `middleware` prefix lets you tell the proxy run and the render of the same route apart by name.

## More proxy fixes

- Concurrent requests through the proxy no longer share breadcrumbs and context. This also covers Edge requests that record no span.
- Requests to your tunnel route no longer show up as proxy spans.

## Cached pages

A page that Next.js serves from its cache was rendered earlier, so its server spans are in another trace. For how the trace view shows these pages, see [Trace view: Cached pages and cache lifecycle](https://sentry.io/changelog/trace-view-cached-pages-cache-lifecycle/). To learn why `'use cache'` may not cache on Vercel, read our [blog post](https://blog.sentry.io/nextjs-use-cache/).

## Get it

Upgrade `@sentry/nextjs` to [11.28.0](https://github.com/getsentry/sentry-javascript/releases/tag/11.28.0) or later. You do not need to change your code. The single trace applies to Next.js 16.4.3 and later. Edge runtime middleware, and custom adapters that run the proxy under a span of their own, are not covered yet.
