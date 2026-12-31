---
title: "Uptime Monitoring Now in Open Beta\t"
slug: uptime-monitoring-now-in-open-beta
summary: Uptime Monitoring is officially in open beta. Now you can stay ahead of the game and keep tabs on your site’s performance 24/7 with ability to customize your alerts. Get real-time updates when your site’s down or acting up, so you’re always in the know.
categories:
  - BETA
  - UPTIME
date: '2024-09-25T00:55:25.818Z'
updated: 2026-12-31
author: gabriel.lopes@sentry.io
---

**Update (December 31, 2026):** [Uptime Monitoring became generally available](https://blog.sentry.io/uptime-monitoring-now-ga/) in February 2025. At launch, each plan included one free monitor. See [pricing for additional monitors](https://docs.sentry.io/pricing/#monitors-pricing).

---

We’re excited to introduce Sentry's Uptime Monitoring, a powerful tool to help you effortlessly track the availability and reliability of your web services. Once configured, it continuously monitors your configured URLs, providing instant alerts and detailed insights to help you identify and resolve downtime promptly.

**Proactive Monitoring of Your Web Services**

Sentry’s Uptime Monitoring performs health checks on configured URLs every minute. If an issue is detected, you'll be notified immediately, such as when:

- The URL returns a status code other than 200 (success).
- The response takes longer than 10 seconds (timeout).
- A DNS resolution error occurs.

By leveraging [distributed tracing](https://docs.sentry.io/concepts/key-terms/tracing/distributed-tracing/), Sentry enables you to pinpoint any errors that occur during an uptime check, streamlining triage and speeding up root cause identification. [Learn more how uptime monitoring works.](https://docs.sentry.io/product/alerts/uptime-monitoring/)

![Uptime Issue Showing a Detected Downtime](https://cslswue7zohm4cat.public.blob.vercel-storage.com/ZrExm70-uptime-issue.png)

**Getting Started with Uptime Monitoring During Open Beta**

Out of the box, Sentry automatically sets up Uptime Monitoring for the most frequently encountered hostname in your error data, ensuring continuous monitoring of your most critical services.

You can also create custom uptime monitoring alerts for specific URLs, with full control over request details like HTTP method, headers, and body parameters.  Uptime Monitoring is free during the open beta, with pricing to be announced at a later date.

[Find out how to set up custom uptime alerts](https://docs.sentry.io/product/alerts/create-alerts/).

![Create Uptime Monitoring alert form](https://cslswue7zohm4cat.public.blob.vercel-storage.com/VRKGq4I-uptime-create-form.png)

💬 **We’d love your feedback**

If you have any thoughts or suggestions, please join the conversation in our [GitHub Discussions](https://github.com/getsentry/sentry/discussions/78100) thread.
