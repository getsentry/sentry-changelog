---
title: Browser Extension Filters - New Additions
slug: browser-extension-filters-new-additions
id: cltri2fft00025xrfmtwms7eu
summary: We've added three more browser extension filters. Noisy Google translations on iOS, adblock noise, and another for filtering noise from crypto wallet extensions.
categories:
  - FRONTEND
  - ISSUES
published: true
date: '2024-03-25T16:35:22.422Z'
author: scott.cooper@sentry.io
---

We've added three new Inbound Filters to the [browser extension filter](https://docs.sentry.io/product/data-management-settings/filtering/#browser-extension-errors) to reduce noise in your frontend projects.

`TypeError: undefined is not an object (evaluating 'a.L')` is a iPhone/iPad error related to using Google Chrome on iOS to translate a page. The stack traces were often misleading and the errors were unactionable.

`TypeError: Cannot redefine property: googletag` is noise often caused by ad block extensions.

`TypeError: Cannot redefine property: (solana|ethereum)` these errors come from crypto wallet extensions that inject JavaScript into every page visited by the user.

[Inbound data filters](https://docs.sentry.io/product/data-management-settings/filtering/) allow you to determine which errors, if any, Sentry should ignore. Explore these by navigating to [Project] > Project Settings > Inbound Filters.
