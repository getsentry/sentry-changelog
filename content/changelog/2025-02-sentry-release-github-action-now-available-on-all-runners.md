---
title: Sentry Release GitHub Action Now Available On All Runners
slug: sentry-release-github-action-now-available-on-all-runners
id: cm6uikxk10001sfhqwy9z3nv1
summary: Sentry's Release GitHub Action is now available for all GitHub-hosted runners.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/4Qpejmg-Continuous_Profiling.jpg
published: true
date: '2025-02-07T09:24:21.870Z'
author: andrei.borza@sentry.io
---

[Sentry's Release GitHub Action](https://docs.sentry.io/product/releases/setup/release-automation/github-actions/) is now supported on all GitHub-hosted runners `ubuntu`, `macos` and `windows` starting with `v1.10.0`.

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
