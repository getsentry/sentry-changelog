---
title: Sentry officially supports INP
slug: sentry-officially-supports-inp
id: cltoiykux00025ptxldjt5ti9
summary: Sentry Performance officially supports INP (Interaction to Next Paint) - Google's newest core web vital.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/oPZc-0Y-Screenshot%202024-03-12%20at%2011.31.36%20AM.png
categories:
  - FRONTEND
  - PERFORMANCE
published: true
date: '2024-03-12T16:29:30.075Z'
author: zoe.chou@sentry.io
---

Starting today, Sentry Performance has support for INP (Interaction to Next Paint) - Google's newest core web vital.

[INP](https://web.dev/articles/inp)  is defined as the worst interaction on a page after the initial page load. Sentry can now capture its duration, associated element, and correlate it to [Replays](https://docs.sentry.io/product/session-replay/)  and [Profiling](https://docs.sentry.io/product/profiling/) *(upon instrumentation)* to help you determine what happened and why. 

Effective immediately, **FID** (First Input Delay) will be replaced by **INP** in our frontend Performance Score. This update is available to any SDK supported by our Browser Javascript SDK. 

**To see INP:**
- Ensure you're using [Javascript version 7.104.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.104.0)  or higher
- The [`enableINP` option](https://docs.sentry.io/platforms/javascript/performance/instrumentation/automatic-instrumentation/#enableinp)  is on

To learn more about INP or Web Vitals in Sentry Performance - please visit [our docs](https://docs.sentry.io/product/performance/web-vitals/). 

If you have any questions, you can find us on [Discord](https://discord.com/channels/621778831602221064/1211800107855646783) , [X](https://twitter.com/getsentry) , or [GitHub](https://github.com/getsentry/sentry/issues/new/choose) .
