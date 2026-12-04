---
title: Sentry's GitHub Action has Improved Runtime Compatibility
slug: sentrys-github-action-has-improved-runtime-compatibility
id: cm7ou86ys00016s6i02ejf47x
summary: Sentry's GitHub Action has improved runtime and compatibility for Linux based GitHub action runners while still supporting Mac OS and Windows runners.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/9FAJ4Yg-Continuous_Profiling.jpg
published: true
date: '2025-02-28T15:10:19.794Z'
author: andrei.borza@sentry.io
---

[Sentry's Release GitHub Action](https://docs.sentry.io/product/releases/setup/release-automation/github-actions/) has improved run time, and compatibility for Linux GitHub Action runners. 

Starting with `v1.11.0`, Linux runners will execute a pre-deployed docker image which improves run time by 2x over the previous version. Mac OS and Windows runners are still supported but are slower than their Linux counterparts due to architectural constraints.

To set up the action, add it as the last step in your CI:

```
- uses: getsentry/action-release@v1
  with:
    environment: 'production'
    # for JavaScript projects with source maps
    inject: true
    sourcemaps: './dist'
```

Please reach out on [GitHub](https://github.com/getsentry/action-release/issues) if you have any feedback or concerns.
