---
title: Slack Threads for Metric Alerts
slug: slack-threads-for-metric-alerts
id: cluilitfg000182o782cl09qa
summary: Sentry's metric alerts will use Slack thread to reduce channel noise from Metric Alerts
categories:
  - INTEGRATIONS
published: true
date: '2024-04-02T16:34:20.078Z'
author: dhrumil.parekh@sentry.io
---

We've often heard complaints about how our metric alerts can spam a channel as the alert changes from Critical/Warning/Resolved.

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/wR0_uxU-image.png)

We'll now use threads in Slack to inform users when a metric alert changes state.

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/CXZl5fw-image.png)

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/R2dxPIY-image.png)

If the alert changes to Critical status- We will send the alert to the main channel. Please join our [discussion](https://github.com/getsentry/sentry/discussions/61601)  to leave any feedback for us
