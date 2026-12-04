---
title: Span Attribute Scrubbing Fix for `http.query`, `url.query`, and `url.full`
slug: span-attribute-scrubbing-fix-for-httpquery-urlquery-and-urlfull
id: cmp70atgl000210ubpakckxme
summary: A regression in data scrubbing prevented specific attributes from being scrubbed
categories:
  - REPLAY
  - SECURITY ADVISORY
published: true
date: '2026-05-20T14:42:24.751Z'
author: geoff.goldsmith@sentry.io
---

We've fixed a [bug in Relay](https://github.com/getsentry/relay/pull/5995) where the following span attributes were excluded from data scrubbing, regardless of project or organization data scrubbing rules:

- `http.query`
- `url.query`
- `url.full`

The issue was caused by a missing default PII annotation on Relay's `SpanData` struct, which caused these fields to be treated as non-sensitive. The `http.query` and `url.query` attributes were introduced in [#5784](https://github.com/getsentry/relay/pull/5784), which exposed the pre-existing mis-categorization on `url.full`. We've also updated our documentation to better clarify how `sendDefaultPii` functions with respect to request query strings.

If you were relying on default scrubbing for these fields and use one of the affected SDKs you should review historical data and consider whether sensitive values may have been retained.

Please see our [Security Advisory](https://github.com/getsentry/relay/security/advisories/GHSA-2r23-8xgw-5g2g)  on GitHub for full details.
