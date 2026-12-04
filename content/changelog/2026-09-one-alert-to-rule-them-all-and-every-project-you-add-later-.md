---
title: 'One alert to rule them all. And every project you add later. '
slug: one-alert-to-rule-them-all-and-every-project-you-add-later-
id: fh2quqnrwwg8wlzdxfgn2tll
summary: "A single alert can now be triggered by an issue in any one of your projects, including all new and future projects. \r\n"
categories:
  - Alerts
broadcastCategory: feature
published: true
date: '2026-09-24T16:19:31.194Z'
author: allison.rogers@sentry.io
---

A single alert can now be triggered by an issue in any one of your projects, including all new and future projects. 

When creating or editing an [Alert](https://sentry.io/orgredirect/organizations/:orgslug/monitors/alerts/), under “*Source”*, choose "*Alert on all issues in all projects*". You no longer need to the list by hand every time a new service is added to Sentry.

![Alert on all issues in all projects.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Alert%20on%20all%20issues%20in%20all%20projects-DfmwaOxBSScPOkR47ZzvlNACdbpwpZ.png)

A few things worth knowing:

- **All admins and managers** can create alerts with the source “*Alert on all issues in all projects*”.
- **It covers any issue, from any monitor.** Uptime failures, cron misses, errors, and metric thresholds, are now all covered by one alert.

[Learn more](https://www.sentry.help/en/articles/17141018-is-it-possible-to-configure-all-alerts-from-one-place-instead-of-doing-it-one-by-one) about configuring alerts for all projects.
