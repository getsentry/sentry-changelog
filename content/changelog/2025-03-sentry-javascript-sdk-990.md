---
title: Sentry JavaScript SDK 9.9.0
slug: sentry-javascript-sdk-990
id: cm8nai0mq0001ymqxvar4360x
summary: Sentry's JavaScript SDK version 9.9.0 includes new features for NextJS, support for upcoming Sentry features as well as performance improvements.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/JAMWQ_c-js-hero.jpg
categories:
  - JAVASCRIPT
  - SDKS
published: true
date: '2025-03-26T07:53:25.593Z'
author: lukas.stracke@sentry.io
---

Version 9.9.0 of the Sentry JavaScript SDKs is [now available](https://github.com/getsentry/sentry-javascript/releases/tag/9.9.0). Some new features:

- Added support for NextJS' new `instrumentation-client.ts` file which is an important step towards full [compatibility with Turbopack](https://github.com/getsentry/sentry-javascript/issues/8105) 
- Browser SDKs now emit `previous_trace` span links to link frontend traces in the Sentry UI. This feature is still Work in Progress in the Sentry dashboard but you can update today and profit later. 
- Multiple performance improvements when capturing and sending events. This is part of an initiative to improve SDK performance by profiling our Node SDK.
- [Multiple fixes and improvements](https://github.com/getsentry/sentry-javascript/releases/tag/9.9.0)  to core, browser and server SDKs.
