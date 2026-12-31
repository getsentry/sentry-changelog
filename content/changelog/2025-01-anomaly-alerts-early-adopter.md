---
title: Simplified alert configuration with anomaly detection (Early Adopter)
slug: anomaly-alerts-early-adopter
summary: Anomaly detection has moved beyond early access. Metric monitors can flag unusual changes without a fixed threshold.
categories:
  - Alerts
  - ISSUES
date: '2025-01-30T07:16:51.336Z'
updated: 2026-12-30
author: alessandro.segala@sentry.io
---

**Update** — Anomaly detection is generally available for [metric monitors](https://docs.sentry.io/product/monitors-and-alerts/monitors/#metric-monitor-settings). Access depends on your [Sentry plan](https://sentry.io/pricing/).

Anomaly alerts automatically detect trends outside expected values, taking the guesswork out of setting up metric alerts. 

Using historical data to detect typical ranges and automatically adapting them means less false alarms as it learns to distinguish between seasonality patterns and abnormal activity.  

![Screenshot of the Sentry configuration for new metric alerts, showing "Anomaly" as an option to enable](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Vok3wGo-Screenshot%202025-01-29%20at%209.37.49%E2%80%AFPM.png)

Anomaly alerts are now available for users in the Trial, Business, or Enterprise plans, that have enrolled in the Early Adopter program.

To create a new alert, head to the Alerts tab within the left nav bar and click on “Create Alert”.

Learn more:

- [Docs: Configure anomaly alerts](https://docs.sentry.io/product/alerts/create-alerts/metric-alert-config/#anomaly-alerts)
- [Blog: Experience fewer false alarms with anomaly detection](https://blog.sentry.io/ai-powered-updates-issue-grouping-autofix-anomaly-detection-and-more/#experience-fewer-false-alarms-with-anomaly-detection)
