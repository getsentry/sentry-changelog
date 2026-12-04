---
title: Trigger alerts and build dashboards for Logs (in beta)
slug: alerts-and-dashboards-support-for-logs
id: cmdginwbl0001p6s4v56lv1bu
summary: "You can now define alerts and build dashboards based on log queries — now available to all beta Logs users.\r\n"
categories:
  - Logs
published: true
date: '2025-07-23T22:25:51.576Z'
author: sasha.blumenfeld@sentry.io
---

You can now define alerts and build dashboards based on log queries — now available to all beta Logs users.

This update makes it easier to monitor application behavior using the logs you’re already sending to Sentry. Whether you're tracking error patterns, job throughput, or usage anomalies, you can now query your logs and:
- Trigger alerts when specific log patterns spike (e.g.
DatabaseError, rate-limited, timeout)
- Watch for drops in log volume that might indicate a silent failure
- Filter by release, env, or custom fields to monitor key segments

![Screenshot 2025-07-23 at 4.30.03 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/HhKDUPE-Screenshot%202025-07-23%20at%204.30.03%E2%80%AFPM.png)

You can also enable anomaly detection on log-based metrics to automatically catch unexpected changes over time — no static thresholds needed.

**How to Get Started**
- [Set up Logs ](https://docs.sentry.io/product/explore/logs/getting-started/)(if you haven’t already) 
- Go to [Explore > Logs](https://sentry.io/orgredirect/explore/logs) and run a query
- Click “Save as” in the top right
Choose either:
    - “An alert for…” to define an alert based on the query
    - “A dashboard widget” to track the data over time
