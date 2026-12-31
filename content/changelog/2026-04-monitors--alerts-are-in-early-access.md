---
title: Monitors & Alerts are in Early Access
slug: monitors--alerts-are-in-early-access
summary: 'Sentry Alerts is splitting into two features — Monitors and Alerts — to give you more control over what you track and how your team gets notified. '
categories:
  - Alerts
date: '2026-04-20T20:06:49.999Z'
updated: 2026-12-31
author: allison.rogers@sentry.io
---

**Update (December 31, 2026):** [Monitors & Alerts became generally available](https://sentry.io/changelog/monitors--alerts--now-generally-available/) in May 2026.

---

Sentry Alerts is splitting into two features — Monitors and Alerts — to give you more control over what you track and how your team gets notified. We know not every problem throws an error, so configure Monitors around the things your team actually cares about — a slow checkout, a failed job, a traffic drop — and alert the right people, when it matters.

![Monitors EA Screenshot.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/ajLJkCc-Monitors%20EA%20Screenshot.png)

**[Monitors](https://sentry.io/orgredirect/organizations/:orgslug/monitors/)**: Set conditions across different data types to detect problems. When a monitor threshold is breached, Sentry creates an issue automatically. [Crons](https://sentry.io/orgredirect/organizations/:orgslug/monitors/crons/) and [Uptime](https://sentry.io/orgredirect/organizations/:orgslug/monitors/uptime/) have also moved to the new Monitors tab.

**[Alerts](https://sentry.io/orgredirect/organizations/:orgslug/monitors/alerts/)**: Define who gets paged, when, and how. Alerts are triggered when issues are created or updated. Connect one alert to many monitors so you configure routing once and reuse it everywhere.

Existing Metric Alerts have been migrated as [Metric Monitors](https://sentry.io/orgredirect/organizations/:orgslug/monitors/metrics/) and are waiting for you in the new Monitors tab. Read our [FAQ article](https://sentry.zendesk.com/hc/en-us/articles/48882501173915-Monitors-Alerts-Guide-FAQ) for more details. 

Check out the [product docs](https://docs.sentry.io/product/new-monitors-and-alerts/) to get started.
