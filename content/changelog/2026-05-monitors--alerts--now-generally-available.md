---
title: Monitors & Alerts — Now Generally Available
slug: monitors--alerts--now-generally-available
id: cmouppbhu0001rj4lble9xv8u
summary: 'We’ve updated how you build alerts - separated now into Monitors and Alerts - to give you more control over what you track and how your team gets notified. '
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/rpr_V5o-Everything_Nothing_Blog.jpeg
categories:
  - METRICS
published: true
date: '2026-05-07T20:47:55.963Z'
author: sasha.blumenfeld@sentry.io
---

Sentry alerts is splitting into two features — Monitors and Alerts — giving you more control over what you track and how your team gets notified.
![image1.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/xyNV9x0-image1.png)
[**Monitors**](https://sentry.io/orgredirect/organizations/:orgslug/monitors/) define what to watch — span attributes, logs, custom metrics, and more. When a threshold is breached, Sentry creates an issue in your stream automatically. [Crons](https://sentry.io/orgredirect/organizations/:orgslug/monitors/crons/)  and [Uptime](https://sentry.io/orgredirect/organizations/:orgslug/monitors/uptime/) now live here too.

[**Alerts** ](https://sentry.io/orgredirect/organizations/:orgslug/monitors/alerts/) define who gets notified and how — Slack, email, PagerDuty, and more. One alert rule can cover multiple monitors across projects, so you can change routing without touching your monitor config.

What this gets you:
- Not every breach deserves a page. Now you can define what your team tracks separately from who gets alerted.
- Every breach creates a trackable issue with context.
- Change who gets paged without touching what's being monitored, and vice versa.

Existing Metric Alerts have been migrated as [Metric Monitors](https://sentry.io/orgredirect/organizations/:orgslug/monitors/metrics/) and your [alert rules](https://sentry.io/orgredirect/organizations/:orgslug/monitors/alerts/) are intact, scoped to routing. 

Read the [FAQ](https://www.sentry.help/en/articles/15007504-monitors-alerts-guide-and-faq) for a full breakdown of what changed, or check out the [product docs](https://docs.sentry.io/product/new-monitors-and-alerts/)  to get started.
