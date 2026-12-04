---
title: Cross-Event Querying is now Generally Available
slug: cross-event-querying-is-now-ga
id: cmorlpac60003jp1x1au9w0vd
summary: 'Cross-Event Querying is now generally available: join queries across logs, metrics, and spans.'
categories:
  - Tracing
published: true
date: '2026-05-04T19:48:34.221Z'
author: benjamin.coe@sentry.io
---

Cross-Event Querying in Trace Explorer lets you search for traces using queries joined across multiple event types, including logs, Application Metrics, and spans.

For example, if you emit a **page.view** metric on soft navigations, you can find frontend traces for a specific user that emitted that metric:

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/t-M4SE4-image.png)

Cross-Event Querying makes it easy to find full traces that correlate with logs or metrics, even when traces are sampled at a lower rate.

This feature is now available for all Sentry users. Give the [docs](https://docs.sentry.io/product/explore/trace-explorer/#how-to-use-cross-event-querying) a read and try it out.
