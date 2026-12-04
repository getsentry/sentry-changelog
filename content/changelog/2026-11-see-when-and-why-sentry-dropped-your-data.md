---
title: See when and why Sentry dropped your data
slug: see-when-and-why-sentry-dropped-your-data
id: v555tpg2omfb7k8brjmcme0a
summary: Quickly see when and why Sentry dropped error events, spans, logs, and metrics data, right in your Explore charts.
categories:
  - Explore
broadcastCategory: feature
published: true
date: '2026-11-18T23:10:22.330Z'
author: allison.rogers@sentry.io
---

Quickly see when and why Sentry dropped error events, spans, logs, and metrics data, right in your [Explore](https://sentry.io/orgredirect/organizations/:orgslug/explore/traces) charts. This makes it easier to differentiate a real change in your data versus missing data, so you can trust the answers you get.

Dropped data appears as a bar along the bottom of each chart. Hover over the bar to see the percent of data lost and click it and you’ll get a breakdown of what was dropped, grouped by reason. 

From there, click a dropped reason to open the docs for more detail and suggested fixes. You can also ask Seer Agent, available for free in beta for all Sentry customers, why your data is being dropped and have it suggest a possible fix for you. 

We’ve also added a new MCP tool, `find_dropped_events`, so your agents know exactly what’s missing and why.

![Investigate and Export Dropped Error Events (1).gif](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Investigate%20and%20Export%20Dropped%20Error%20Events%20%281%29-5eUKkTBTNMLfqoZW22XaBRC6z4ejsF.gif)

The dropped data is now generally available. Learn more about in our [docs](https://docs.sentry.io/product/explore/dropped-data/).
