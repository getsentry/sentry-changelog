---
title: Sentry's Release GitHub Action has improved Sourcemaps Support
slug: sentrys-release-github-action-has-improved-sourcemaps-support
id: cm5xy1yk500045uxb48u9puec
summary: Sentry's Release GitHub Action has improved sourcemaps Support to ensure stacktraces of issues can be properly un-minified.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/mV987xk-Continuous_Profiling.jpg
published: true
date: '2025-01-15T18:24:55.716Z'
author: andrei.borza@sentry.io
---

[Sentry's Release GitHub Action](https://github.com/marketplace/actions/sentry-release) now supports injecting Debug IDs into JavaScript source files and sourcemaps  to ensure stacktraces of issues can be properly un-minified. We **strongly recommend enabling** this if you use the action to upload sourcemaps. 

Simply set `inject: true` in your GitHub workflow:

```
- uses: getsentry/action-release@v1
  with:
    environment: 'production'
    inject: true
    sourcemaps: './dist'
```

Read more about [Artifact Bundles here](https://docs.sentry.io/platforms/javascript/sourcemaps/troubleshooting_js/artifact-bundles/). Please reach out on [GitHub](https://github.com/getsentry/action-release/issues) if you have any feedback or concerns.
