---
title: Connecting your DB Query to the exact line of code
slug: 2023-12-20-connecting-your-db-query-to-the-exact-line-of-code
id: clsa4p8v000441tnv4pjjjs23
summary: Today we are excited to launch an update to the Queries tool that will lead developers from the SQL query directly to the source code. Many modern...
categories:
  - BACKEND
  - PERFORMANCE
published: true
date: '2023-12-20T21:34:24.000Z'
---

Today we are excited to launch an update to the [Queries](https://docs.sentry.io/product/performance/queries/) tool that will lead developers from the SQL query directly to the source code. Many modern applications rely on ORMs (e.g., SQLAlchemy) to interact with the DB, so identifying the code context is essential to resolving performance problems.

The precise line of application code triggering the query will be surfaced to the user on the Query Summary page:

![](https://cslswue7zohm4cat.public.blob.vercel-storage.com/connecting-your-db-query-to-the-exact-line-of-code-1.jpg)

**For the initial feature release, we will be supporting Laravel and Django. Additional platforms will be supported in the future.**

Please Note: To use the Queries tool, you will need to set up our Performance product. Please take a look at our [setup guide](https://docs.sentry.io/product/performance/getting-started/) to get started.

Want to learn more or have questions? Take a look at our [documentation](https://docs.sentry.io/product/performance/queries/) and join the [discussion on Github](https://github.com/getsentry/sentry/discussions/62118).
