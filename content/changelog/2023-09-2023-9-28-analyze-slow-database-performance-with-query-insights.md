---
title: Analyze Slow Database Performance with Query Insights
slug: 2023-9-28-analyze-slow-database-performance-with-query-insights
id: clsa4qsml00eg1tnvlexs8iwr
summary: As of today, Sentry has introduced the new Queries Insights workflow as the latest addition to our Performance product. With Query Insights, you can quickly...
published: true
date: '2023-09-28T17:31:19.000Z'
---

As of today, Sentry has introduced the new [Queries Insights](https://docs.sentry.io/product/performance/queries/) workflow as the latest addition to our Performance product.

With Query Insights, you can quickly identify and analyze those slow queries consuming the most time in your database. You will find the Queries feature tab just under Performance in the sidebar.

![queries-landing-page](https://cslswue7zohm4cat.public.blob.vercel-storage.com/G7GBEac-2023-9-28-analyze-slow-database-performance-with-query-insights.png)

* On the Queries landing page, you will find a searchable list of database Queries from your application, ordered by total run time

* By clicking into any of these queries, you can zoom into the details for the selected query and investigate sample events to better understand the context for any performance bottlenecks

Please note that to use Query Insights, you will need to set up our Performance product. Please take a look at our [setup guide](https://docs.sentry.io/product/performance/getting-started/) for instructions.

Want to learn more or have questions? Take a look at our [blog post](https://blog.sentry.io/find-slow-database-queries-with-query-insights/) and join the [discussion on Github](https://github.com/getsentry/sentry/discussions/57082).
