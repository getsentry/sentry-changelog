---
title: MongoDB is now Supported by Queries
slug: mongodb-is-now-supported-by-queries
id: cm34xfb8v0001prtvt7bk4tub
summary: The Queries view has added support for MongoDB, its first no-SQL database system.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/e8mk2GE-mongo-trace-context.png
categories:
  - PERFORMANCE
published: true
date: '2024-11-06T16:06:10.189Z'
author: benjamin.coe@sentry.io
---

Sentry's [Queries](https://docs.sentry.io/product/insights/queries/) view helps you investigate your database performance, in terms of throughput and duration, so that you can prioritize fixing the parts of your application where it spends the most time talking to the database.

Up until recently, [Queries](https://docs.sentry.io/product/insights/queries/)  only supported SQL databases, such as Postgres and MySQL.

Support has now been added for MongoDB. In the Query view, you can select *MongoDB* as the system, as well as selecting specific commands and collections you wish to filter by:

![example-of-find.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/ApkJf28-example-of-find.png)

As with SQL, we group together similar MongoDB queries, which you can use to drill down, find exemplar spans see where queries are used in your application, and make decisions about how to optimize performance:

![grouped-queries.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/obVCr08-grouped-queries.png)

MongoDB spans are instrumented in [sentry-python](https://github.com/getsentry/sentry-python) from [v2.11.0](https://github.com/getsentry/sentry-python/releases/tag/2.11.0) onwards and in [sentry-javascript](https://github.com/getsentry/sentry-javascript) since v5.29.0.

If we're missing instrumentation for an SDK you would like to see, or if you have any other questions, please reach out on [Discord](https://discord.gg/sentry) or [Twitter](https://twitter.com/benjamincoe).
