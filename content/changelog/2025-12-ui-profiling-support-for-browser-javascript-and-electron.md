---
title: UI Profiling support for Browser JavaScript and Electron
slug: ui-profiling-support-for-browser-javascript-and-electron
id: cminf0l470001w8mh4e7c6e42
summary: UI Profiling is now supported in the Sentry Browser JavaScript and Electron SDKs
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/hdbEGyI-github_sdk_js.webp
categories:
  - PROFILING
published: true
date: '2025-12-01T17:25:26.807Z'
author: aprasad@sentry.io
---

[Sentry UI Profiling](https://docs.sentry.io/product/explore/profiling/) can help you debug performance bottlenecks like janky animations, high interaction latency, and slow loading times on frontend applications. It allows you to understand where time is being spent in your application at a **function level**.

The Sentry Electron and JavaScript SDKs now support UI profiling. See the docs below on how to set it up:

### Electron (`7.4.0`+)

- [Electron](https://docs.sentry.io/platforms/javascript/guides/electron/profiling/)

### JavaScript (`10.27.0`+)

- [Browser JavaScript](https://docs.sentry.io/platforms/javascript/profiling/)
- [Angular](https://docs.sentry.io/platforms/javascript/guides/angular/profiling/)
- [Ember](https://docs.sentry.io/platforms/javascript/guides/ember/profiling/)
- [React](https://docs.sentry.io/platforms/javascript/guides/react/profiling/)
- [Solid](https://docs.sentry.io/platforms/javascript/guides/solid/profiling/)
- [Svelte](https://docs.sentry.io/platforms/javascript/guides/svelte/profiling/)
- [Vue](https://docs.sentry.io/platforms/javascript/guides/vue/profiling/)

If you're currently using transaction-based profiling we recommend you [migrate to UI Profiling](https://docs.sentry.io/product/explore/profiling/continuous-ui-profiling-migration-guide/).
