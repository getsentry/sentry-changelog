---
title: 'New Issue Type: Low-Value Spans (Beta)'
slug: new-issue-type-low-value-spans-beta
id: xk94h24ad404ct1akn0mw50x
summary: Sentry now automatically detects high-volume, low-signal spans to help you reduce noise, lower your span bill, and keep your traces useful.
categories:
  - ERROR MONITORING
  - ISSUES
  - PERFORMANCE
  - Tracing
broadcastCategory: feature
published: true
date: '2026-07-08T16:30:35.582Z'
author: sasha.blumenfeld@sentry.io
---

Sentry now detects spans that are high-volume but low-signal and surfaces them as a new issue type: low-value span issues. It is in open beta and available to all Business and Enterprise plans. 
![Screenshot 2026-07-07 at 11.07.58 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Screenshot%202026-07-07%20at%2011.07.58%E2%80%AFPM-ekJdNfEOnq8MzZ2gRtzi3L0nPuvJpN.png)

This new issue type can be found in  **Issues → Configuration** (or filter with issue.category:configuration). Each issue tells you:
- **The affected span** — click through to Trace Explorer to see matching samples
- **Projected 30-day span volume**
- **Estimated cost** of storing it
- **Average duration**

![Screenshot 2026-07-07 at 11.09.38 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Screenshot%202026-07-07%20at%2011.09.38%E2%80%AFPM-0iJE04HeAgiBceXM2xJFFLpEe35GEN.png)

The Troubleshooting section shows whether the span comes from SDK auto-instrumentation or custom code, with a ready-to-use snippet to remove it. [Seer](https://docs.sentry.io/product/ai-in-sentry/seer/autofix/) can also apply the fix directly from the issue.

![Screenshot 2026-07-07 at 11.19.10 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Screenshot%202026-07-07%20at%2011.19.10%E2%80%AFPM-HsdxUxAUaNYdgScVLRrT0pGEjfUqjE.png)

A few things to know:
- These issues are excluded from the default search
- They don't trigger workflow notifications
- Available on Business and Enterprise plans only

[Read the docs](https://docs.sentry.io/product/issues/issue-details/low-value-span-issues/)
