---
title: Understand the User Impact of Poor Web Vitals with Session Replay
slug: understand-the-user-impact-of-poor-web-vitals-with-session-replay
id: cm0ya7t6y00013iedou6dsuio
summary: Replay now has Web Vital breadcrumbs, which show the Web Vital score as well as the elements contributing to that score.
categories:
  - JAVASCRIPT
  - REPLAY
published: true
date: '2024-09-12T18:13:04.141Z'
author: catherine.lee@sentry.io
---

We added [Web Vitals](https://docs.sentry.io/product/insights/web-vitals/) in replays so you can see which elements are related to your Web Vital scores and the overall user impact of poor Web Vitals. Our Web Vital breadcrumbs show you the rating (good, meh, or poor), the selector or [React component name](https://changelog.sentry.dev/changelog/react-component-names-is-now-available/) of relevant elements, and the duration of that Web Vital. When you hover over a Web Vital breadcrumb, the element related to that Web Vital score are also highlighted in the replay. Our supported Web Vitals in Session Replay are CLS, FID, INP, and LCP.

![Replay Web Vitals arcade](https://cslswue7zohm4cat.public.blob.vercel-storage.com/VHEMk_Y-Replay%20Web%20Vitals%20arcade.gif)

To see this feature, make sure your minimum SDK version is 8.29.0 (if you are on SDK version 7.x, please follow these [migration docs](https://github.com/getsentry/sentry-javascript/blob/master/MIGRATION.md#upgrading-from-7x-to-8x)) *and* have [Session Replay installed](https://docs.sentry.io/product/explore/session-replay/web/getting-started/) .

If you have any feedback or encounter issues with this feature, please open a [GitHub issue](https://github.com/getsentry/sentry-javascript/issues/new/choose).
