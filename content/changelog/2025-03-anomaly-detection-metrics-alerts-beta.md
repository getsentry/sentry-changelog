---
title: Anomaly detection simplifies alert configuration–now in beta
slug: anomaly-detection-metrics-alerts-beta
summary: Anomaly alerts make metrics-based alerts easier to create and more flexible, by automatically detecting thresholds and adjusting them based on seasonality. They are now available in open beta.
categories:
  - Alerts
date: '2025-03-25T19:31:16.876Z'
updated: 2026-12-31
author: alessandro.segala@sentry.io
---

**Update (December 31, 2026):** By June 2025, anomaly detection was generally available for metric alerts. See [metric monitor settings](https://docs.sentry.io/product/monitors-and-alerts/monitors/#metric-monitor-settings) and [plan availability](https://sentry.io/pricing/).

---

Anomaly detection removes the complexity and guesswork of creating metric-based alerts, by automatically recognizing patterns in your data and identifying when something deviates from the norm. It dynamically adjusts thresholds based on seasonality and long-term trends—all out of the box, with zero required configuration. This means fewer false positives and ensures you catch critical issues without the guesswork.

![Image showing monitoring a metric, such as application's throughput. The chart shows two "anomalies", indicated by a red bar: a spike and a dip. Sentry opens an alert automatically in response to those anomalies.](https://cslswue7zohm4cat.public.blob.vercel-storage.com/7vEbftw-anomaly-alert-example.jpg)

For example, you can configure anomaly detection to monitor your app’s throughput. When Sentry detects unusual deviations from regular patterns (“anomalies”) it triggers an alert automatically, such as the spike and dip in red in the chart above. This allows your team to quickly be notified and address the issue.

Anomaly alerts are now available in open beta for all Sentry users on a Trial, Business, or Enterprise plan.

![Screenshot of the Sentry interface for creating anomaly alerts](https://cslswue7zohm4cat.public.blob.vercel-storage.com/-wUHmZ0-anomaly-alert-setup.webp)

To get started, navigate to the _Alerts_ tab in the left nav bar and click on _Create Alert_. From there, select a metric and choose _Anomaly_ as your detection method, optionally adjust the sensitivity, and let Sentry handle the rest.

Learn more:
- [Docs: Configure anomaly alerts](https://docs.sentry.io/product/alerts/create-alerts/metric-alert-config/#anomaly-alerts)
- [Blog: Anomaly Alerts Now in Open Beta: Smarter Monitoring, Fewer False Alarms](https://blog.sentry.io/anomaly-alerts-open-beta-smarter-monitoring-fewer-false-alarms/)
