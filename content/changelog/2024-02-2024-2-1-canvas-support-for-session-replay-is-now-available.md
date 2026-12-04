---
title: Canvas Support for Session Replay is Now Available
slug: 2024-2-1-canvas-support-for-session-replay-is-now-available
id: clsa4r22p00g81tnv8fqlgj9o
summary: We're excited to announce canvas support is now available in beta for Session Replay videos. For all websites/apps that leverage HTML canvas elements, you...
categories:
  - BETA
  - REPLAY
  - SDKS
published: true
date: '2024-02-01T18:05:12.000Z'
---

We're excited to announce canvas support is now available in beta for Session Replay videos. 🎉

For all websites/apps that leverage HTML canvas elements, you can now configure replays to show canvas elements. This gives you the context & insight you need to debug tricky errors in your application related to those elements, and better understand the severity of those errors.

Here are the steps to get this installed:

1. Upgrade your SDK to the [latest version](https://github.com/getsentry/sentry-javascript/releases/tag/7.99.0)

2. Set up [Session Replay](https://docs.sentry.io/product/session-replay/getting-started/) if you have not already

3. In `Sentry.init()`, add `Sentry.replayCanvasIntegration()` to your `integrations` array

For more information on how to set up canvas and optimize performance, see [here](https://docs.sentry.io/platforms/javascript/session-replay/). Please note that there is currently no PII scrubbing in canvas recordings.

If you have any feedback or encounter issues setting this up, [please open a GitHub ticket](https://github.com/getsentry/sentry-javascript/issues/new/choose).

*Before Canvas Recording is Enabled*

![](https://cslswue7zohm4cat.public.blob.vercel-storage.com/canvas-support-for-session-replay-is-now-available-1.jpg)

*After Canvas Recording is Enabled*

![](https://cslswue7zohm4cat.public.blob.vercel-storage.com/canvas-support-for-session-replay-is-now-available-2.jpg)
