---
title: Attribute Breakdowns and Automated Comparisons for Spans
slug: attribute-breakdowns-and-automated-comparisons-for-spans
id: cmk1ej75j00015pooh2cpnv2e
summary: See a breakdown of values across several attributes without manual querying. You can also compare breakdowns between any spike on your span based metric chart and the rest of the time range.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/kqqvpLg-TraceHero.jpeg
published: true
date: '2026-01-05T20:53:17.149Z'
author: dhrumil.parekh@sentry.io
---

Attribute Breakdown helps you quickly answer “what changed?” by comparing a selected time window against baseline traffic — without iterating on multiple group-bys.

Select a time range in a chart and Sentry compares spans in that window to normal traffic, surfacing attribute values that are over-represented relative to the baseline.

With Attribute Breakdown, you can do things like:
- Identify which span attributes are driving an increase in errored or slow spans.
- See which span ops, services, or regions are disproportionately represented during a regression.
- Compare spans during a spike to baseline to understand what changed.

How it works:
 When you select a time range, Sentry automatically compares spans inside that window to spans outside it. It analyzes span attributes and highlights values that contribute disproportionately to the selected period, helping you identify likely causes without manually slicing the data across attributes.


![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/I5W-JcM-image.png)
![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/vG8h5wM-image.png)
