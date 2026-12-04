---
title: Performance and Insights are merging
slug: performance-and-insights-are-merging
id: cm3hog70v00015tll9plwa9jd
summary: Performance and Insights are merging and in the process focusing on the domains frontend, backend, mobile, and AI.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/JN2hRxs-frontend-insights.png
categories:
  - PERFORMANCE
published: true
date: '2024-11-14T19:45:51.451Z'
author: benjamin.coe@sentry.io
---

The links under **Insights** (*Queries*, *Requests*, *Assets*, *Web Vitals*, *Caches*, *Queues*, *App Starts*, *Screen Loads*, *LLM Monitoring*) have been removed,  replaced with **Frontend**, **Backend**, **Mobile**, and **AI**.

No functionality has been taken away, the old Insights pages have simply been organized under each of these categories:

![simplified-ui.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/zDF4dY0-simplified-ui.png)

Along with reworking the navigation, a landing page has been introduced for each domain. These landing pages are similar to the old  [Performance](https://docs.sentry.io/product/performance/) landing page, but are filtered to show transactions relevant to the given domain. Mobile shows transactions such as _ui.load_, and _ui.action.click_, Backend shows transactions like _http.server_ and _db_, etc.

We will continue to iterate on each of these domain focused landing pages, surfacing the data in Sentry most interesting to each domain, e.g., Web Vitals for frontend developers, database query performance for backend developers.

Once user become accustomed with the new navigation, we will be removing the **Performance** link from navigation, noting that its functionality will be available on each of the domain focused landing pages.
