---
title: Simplified alert configuration with anomaly detection (Early Adopter)
slug: anomaly-alerts-early-adopter
summary: Anomaly alerts, available for Early Adopters, automatically sets thresholds for metric alerts based on historical data, simplifying the configuration of new alerts
categories:
  - Alerts
  - ISSUES
date: '2025-01-30T07:16:51.336Z'
updated: 2026-12-31
author: alessandro.segala@sentry.io
---

**Update (December 31, 2026):** By June 2025, anomaly detection was generally available for metric alerts. See [metric monitor settings](https://docs.sentry.io/product/monitors-and-alerts/monitors/#metric-monitor-settings) and [plan availability](https://sentry.io/pricing/).

---

Anomaly alerts automatically detect trends outside expected values, taking the guesswork out of setting up metric alerts. 

Using historical data to detect typical ranges and automatically adapting them means less false alarms as it learns to distinguish between seasonality patterns and abnormal activity.  

![Screenshot of the Sentry configuration for new metric alerts, showing "Anomaly" as an option to enable](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Vok3wGo-Screenshot%202025-01-29%20at%209.37.49%E2%80%AFPM.png)

Anomaly alerts are now available for users in the Trial, Business, or Enterprise plans, that have enrolled in the Early Adopter program.

To create a new alert, head to the Alerts tab within the left nav bar and click on “Create Alert”.

Learn more:

- [Docs: Configure anomaly alerts](https://docs.sentry.io/product/alerts/create-alerts/metric-alert-config/#anomaly-alerts)
- [Blog: Experience fewer false alarms with anomaly detection](https://blog.sentry.io/ai-powered-updates-issue-grouping-autofix-anomaly-detection-and-more/#experience-fewer-false-alarms-with-anomaly-detection)
