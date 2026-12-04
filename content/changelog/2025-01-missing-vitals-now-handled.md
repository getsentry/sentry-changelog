---
title: Unsupported Web Vitals measurements are now omitted in score calculation
slug: missing-vitals-now-handled
id: cm5o9x2820002jvhksxhcsw5d
summary: Web Vitals Performance Scores now omit unsupported measurements.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/ZtL7EXk-firefox-improved-vitals.png
categories:
  - FRONTEND
  - PERFORMANCE
published: true
date: '2025-01-10T17:11:23.558Z'
author: benjamin.coe@sentry.io
---

Not every browser supports the full set of web vitals (see: [Web Vitals Browser Support](https://docs.sentry.io/product/insights/frontend/web-vitals/web-vitals-concepts/#browser-support)). Until recently, we treated these missing vitals as 0 when calculating [Performance Score](https://docs.sentry.io/product/insights/frontend/web-vitals/#performance-score). This wasn't ideal, your performance may have been great across the metrics collected, but Sentry would show a low overall score due to unsupported vitals.

When calculating the performance score, the score is now based on the subset of vitals supported by a given browser.

As this rolls out you may changes in your Web Vitals Performance Score, with the score increasing for some browsers.

Read more about [Web Vitals](https://docs.sentry.io/product/insights/frontend/web-vitals/).  If you have any feedback, we'd love to hear it on [GitHub](https://github.com/getsentry/sentry/issues/new/choose) or [Discord](https://discord.gg/sentry) .
