---
title: Compare Queries in Trace Explorer  (Early Adopters)
slug: compare-queries-in-trace-explorer--early-adopters
id: cm7nyi2r7000112mf3z8t0ytb
summary: 'Compare several queries simultaneously to find correlations between span metrics '
published: true
date: '2025-02-27T23:11:52.281Z'
author: dhrumil.parekh@sentry.io
---

You can now compare queries in Explore->Traces - This lets you easily correlate different metrics and aggregations to help you validate/invalidate different hypotheses during debugging.

To get started head to Explore->Traces and click the Compare button.

You can compare several metrics with different aggregations and filters. For example you could try comparing the p90 of the database latency vs the count of database pool connections opened (a custom span)

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/ZmCKe4o-image.png)
