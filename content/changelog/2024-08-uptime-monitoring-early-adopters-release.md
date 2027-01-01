---
title: Uptime Monitoring Early Adopters Release
slug: uptime-monitoring-early-adopters-release
summary: "Uptime Monitoring is now available in early access to help track your website's availability. It automatically detects and monitors your most critical URL, triggering alerts based on its status. Make sure to enable early adopter access to use this feature.\r\n"
categories:
  - EARLY ACCESS
  - UPTIME
date: '2024-08-15T18:46:39.962Z'
updated: 2026-12-31
author: gabriel.lopes@sentry.io
---

**Update (December 31, 2026):** [Uptime Monitoring became generally available](https://blog.sentry.io/uptime-monitoring-now-ga/) in February 2025. [Setting up a monitor](https://docs.sentry.io/product/monitors-and-alerts/monitors/uptime-monitoring/) no longer requires Early Adopter access.

---

Sentry's Uptime Monitoring lets you monitor the availability and reliability of your web services effortlessly. In this release, uptime is automatically configured as a new alert for only the most relevant URL detected in your organization.

![uptime-alert-example.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/SntYf6c-uptime-alert-example.png)

Uptime Monitoring performs GET requests every 5 minutes to verify your URLs are operational. Only URLs that return a 2xx status code are considered successful, and we’ve included automatic handling of 3xx redirects to prevent false downtime alerts. A 10-second timeout is in place, with any unresponsive servers flagged as potential issues. We also monitor DNS resolution problems, logging any detected issues as failures.

If a failure is detected, a new uptime issue is created with detailed error information. Customize your notification preferences to stay informed via email, Slack, or other channels, ensuring you can quickly address any downtime.

If you're interested in using Uptime Monitoring, ensure you’ve enabled early adopter access in your settings. For more details on managing your alerts, check out our [documentation](https://docs.sentry.io/product/alerts/uptime-monitoring/). We’d love to hear your feedback – reach out to us at [uptime-feedback@sentry.io](mailto:uptime-feedback@sentry.io).
