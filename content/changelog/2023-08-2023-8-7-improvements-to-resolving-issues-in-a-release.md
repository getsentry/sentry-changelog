---
title: Improvements to Resolving Issues in a Release
slug: 2023-8-7-improvements-to-resolving-issues-in-a-release
id: clsa4qmtw00d81tnv8rzqhpez
summary: 'We''ve shipped a few quality of life updates to resolving issues in a release:'
categories:
  - ISSUES
  - RELEASES
published: true
date: '2023-08-07T18:59:04.000Z'
---

We've shipped a few quality of life updates to resolving issues in a release:

1. Clarified if the release used to resolve an issue is using semantic versioning. Customers may use formatting like v1.0.0, which Sentry does not consider as semver. Rather, Sentry is looking for a format like package@1.0.0. [Learn more here](https://docs.sentry.io/platforms/rust/guides/actix-web/configuration/releases/#bind-the-version)

   ![](https://cslswue7zohm4cat.public.blob.vercel-storage.com/improvements-to-resolving-issues-in-a-release-1.jpg)

2. When an issue becomes a regression, the issue activity now describes how the two release versions were compared. If the project is using semver, Sentry compares the versions. Everything else is compared using date released.

   ![](https://cslswue7zohm4cat.public.blob.vercel-storage.com/improvements-to-resolving-issues-in-a-release-2.jpg)

3. Improved the user experience when releases need to be set up.

![](https://cslswue7zohm4cat.public.blob.vercel-storage.com/improvements-to-resolving-issues-in-a-release-3.jpg)
