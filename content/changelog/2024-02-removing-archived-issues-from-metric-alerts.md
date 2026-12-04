---
title: Removing Archived Issues from Metric Alerts
slug: removing-archived-issues-from-metric-alerts
id: clt2ww72z00041t7a8vi8els6
summary: You can now use `is:unresolved` directly in metric alerts which automatically excludes events from archived or resolved issues..
categories:
  - BUSINESS
  - ERROR MONITORING
  - ISSUES
  - TEAM
published: true
date: '2024-02-20T12:25:47.173Z'
author: dgriesser@sentry.io
---

If you’ve set up a Sentry metric alert to alert on the number of errors in your application, you’ve likely found that this count of errors includes events from archived, resolved, and unresolved issues. This can be less than ideal, since spiking archived issues can trigger your metric alert and create unnecessary noise.

Previously, the best solution was to exclude noisy archived issues manually via `!issue.id:123` which would exclude events from that issue in your metric alert. You can now use `is:unresolved` directly in metric alerts which automatically excludes events from archived or resolved issues.

![3gorlwuelyqhpi3v8tpcwof4kcb0.webp](https://cslswue7zohm4cat.public.blob.vercel-storage.com/ki4MYr4-3gorlwuelyqhpi3v8tpcwof4kcb0.webp)

We’ve also added banners to your existing error metric alerts if they’re not using is:unresolved. When applying this new filter to your metric alert, you should review the threshold values for critical, warning, and resolved since the total number events will have changed.

![wjomnhwtygsvph21xx17vqsylb4e.webp](https://cslswue7zohm4cat.public.blob.vercel-storage.com/wiOKMj8-wjomnhwtygsvph21xx17vqsylb4e.webp)
