---
title: Introducing the Mobile Vitals
slug: introducing-the-mobile-vitals
id: cm6qmy7r70002re2l6czevag3
summary: We've introduced an opinionated Mobile Vitals landing page, summarizing your mobile metrics.
categories:
  - MOBILE
  - PERFORMANCE
published: true
date: '2025-02-04T20:52:04.588Z'
author: benjamin.coe@sentry.io
---

We're introducing a Mobile Vitals landing page. This page takes the metrics shown by [App Starts](https://docs.sentry.io/product/insights/mobile/app-starts/), [Screen Loads](https://docs.sentry.io/product/insights/mobile/screen-loads/), and
[Screen Rendering](https://blog.sentry.io/fix-slow-sites-faster-domain-specific-performance-insights-mongodb-support-continuous-profiling/#smarter-screen-rendering-insights-for-mobile), and presents them in one place with opinionated scores similar to [Web Vitals](https://docs.sentry.io/product/insights/frontend/web-vitals/).

![mobile-vitals.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/QVE-pbU-mobile-vitals.png)

We provide recommendations for Cold Start and Warm Start performance based on [Android Vitals](https://developer.android.com/topic/performance/vitals/launch-time#av). In the future, we plan to provide similar recommendations for TTID, TTFD, and other mobile metrics.

From the overview page, you can drill down into an individual screen to see App Start, Screen Load, and Screen Rendering
metrics.

![screen-summary.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/rnQXrus-screen-summary.png)

This feature is currently being released to [Early Adopters](https://docs.sentry.io/organization/early-adopter-features/). If you have any feedback, we'd love to hear it on [GitHub](https://github.com/getsentry/sentry/issues/new/choose) or [Discord](https://discord.gg/sentry).
