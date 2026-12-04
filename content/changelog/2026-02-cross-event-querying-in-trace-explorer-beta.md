---
title: Cross-Event Querying in Trace Explorer (Beta)
slug: cross-event-querying-in-trace-explorer-beta
id: cml9jizia000120g2jzh6ko6g
summary: Cross-Event querying allows you to refine your search for spans based on their relationship to other events in a distributed trace.
categories:
  - Tracing
published: true
date: '2026-02-05T14:40:11.522Z'
author: benjamin.coe@sentry.io
---

Cross-Event Querying lets you refine your search for spans by joining on additional Sentry event types connected by a trace (currently, span and log events are supported).

So now you can ask questions like

*“show me webhooks that write to a database”:*

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/nKuGbN8-image.png)

*Or, “show me backend services that log errors”:*

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/LLZKgFk-image.png)

Cross Event querying is currently available for [Early Adopters](https://docs.sentry.io/organization/early-adopter-features/). To try it out, open [Trace Explorer](https://docs.sentry.io/product/explore/trace-explorer/) and click the plus button next to the search bar.

Please reach out on [GitHub](https://github.com/getsentry/sentry/issues/new/choose) or [Discord](https://discord.gg/sentry) if you have any feedback.
