---
title: AI-powered Issue Grouping now Generally Available
slug: ai-powered-issue-grouping-now-generally-available
id: cm6h3f99d00031tt7s3levca4
summary: We have updated the Sentry issue grouping algorithm to improve duplicate detection and reduce noise, resulting in 40% less issues and alerts.
categories:
  - AI/ML
  - Alerts
  - ISSUES
published: true
date: '2025-02-05T17:45:25.685Z'
author: alessandro.segala@sentry.io
---

AI Issue Grouping, which has been in beta [since last August](https://blog.sentry.io/cancel-the-issue-noise/), is now generally available. 

With AI Issue Grouping,Sentry layers on  “semantic” fingerprinting to detect duplicate issues on top of existing, rule-based grouping. Before this change, small differences, like new Python versions, would result in new issues created; now, these types of issues are grouped together, reducing the number of issues created by 40%.

AI Issue Grouping is automatically enabled  on all Sentry projects at no additional cost.

- [Blog post: How we use AI at Sentry to produce 40% fewer issues–and prevent millions of noisy alerts](https://blog.sentry.io/how-sentry-decreased-issue-noise-with-ai/)
- [Docs: Issue Grouping](https://docs.sentry.io/concepts/data-management/event-grouping/)

![Screenshot of the Sentry issues view](https://cslswue7zohm4cat.public.blob.vercel-storage.com/JQx5SDY-Screenshot%202025-02-05%20at%203.43.25%E2%80%AFPM.webp)
