---
title: Sentry GitHub Action v3
slug: sentry-github-action-v3
id: cm7swfhbr0001nd4m8qeqnzxh
summary: 'Sentry''s Release GitHub Action v3 is out with improved source maps support '
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/xQiuogo-Continuous_Profiling.jpg
published: true
date: '2025-03-03T11:37:12.792Z'
author: andrei.borza@sentry.io
---

[Sentry's Release GitHub Action](https://github.com/marketplace/actions/sentry-release) v3 is out with improved support for JavaScript source maps to ensure stacktraces of issues can be properly un-minified.  

The action now automatically injects Debug IDs into your JavaScript source files and source maps.

```
- uses: getsentry/action-release@v3
  with:
    environment: 'production'
    # for JavaScript projects with source maps
    sourcemaps: './dist'
```

Read more about [Artifact Bundles here](https://docs.sentry.io/platforms/javascript/sourcemaps/troubleshooting_js/artifact-bundles/). Please reach out on [GitHub](https://github.com/getsentry/action-release/issues) if you have any feedback or concerns.
