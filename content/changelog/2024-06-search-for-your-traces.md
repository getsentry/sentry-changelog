---
title: Search for your Traces
slug: search-for-your-traces
id: clxkri4ij0001f41rjseag9jt
summary: Directly search for relevant traces to help debug problems
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/N4QOwbE-TraceHero.jpeg
categories:
  - PERFORMANCE
published: true
date: '2024-06-20T16:34:30.530Z'
author: dhrumil.parekh@sentry.io
---

You can now search for traces by querying for specific spans. Go to the **Explore**->**Traces** to get started
![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/U_8oxl8-image.png)

The trace explorer allows you to specify conditions to match up to 3 different spans within a trace. This lets you find exemplar traces where a single trace contains 3 spans each matching a separate condition.

One example use case for this is if you want to find a trace for a specific user loading a specific page in the browser, and within the same trace, the backend made an HTTP request that took over 1s. Here's what that query would look like:
![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/yrRpmok-image.png)


To get started with sending traces follow our [docs](https://docs.sentry.io/product/performance/getting-started/)
