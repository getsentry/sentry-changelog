---
title: Trace Explorer with span based metrics available for Early Adopters
slug: span-based-metrics
id: cm6l6bzgv0001a4zpi5k58lev
summary: Aggregate any span based attribute to track metrics without cardinality constraints
published: true
date: '2025-01-31T22:09:00.187Z'
author: dhrumil.parekh@sentry.io
---

Early Adopter customers now have access to the new Traces UI. 

Head to **Explore->Traces** to get started
![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Kt67nPo-image.png)

This UX lets you easily filter and search for any span or trace samples while visualizing your preferred metric like avg or p90 of span.duration. You can freely aggregate any numeric span attribute. If you switch to Aggregates you can then group you metrics by any span attribute. Here's an example use case: Track checkout flows with cart_value or payment_method, surface which high-value checkouts are lagging, and triage instantly.

Read our [docs](https://docs.sentry.io/product/explore/new-trace-explorer/) to learn more.

If you want access to this feature just go to your Org's General Settings and turn on the Early Adopter flag.
