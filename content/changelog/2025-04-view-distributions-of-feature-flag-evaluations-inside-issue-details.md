---
title: View Distributions of Feature Flag evaluations inside Issue Details
slug: view-distributions-of-feature-flag-evaluations-inside-issue-details
id: cm9a8zszn00041442mc80zvh2
summary: We've created a view to show the distribution of Feature Flag values within an Issue. This feature is accessible from the tag drawer in the new issue details UI ("View all tags and feature flags" button).
categories:
  - ISSUES
  - JAVASCRIPT
  - PYTHON
  - UI/UX UPDATE
published: true
date: '2025-04-09T20:46:17.908Z'
author: ryan.albrecht@sentry.io
---

We've created a view to show the distributions of Feature Flag values within an Issue. This feature is accessible from the tag drawer in the new issue details UI ("View all tags and feature flags" button).

![Screenshot 2025-04-09 at 11.31.12 AM (1).png](https://storage.googleapis.com/sentry-docs-changelog/IyFjHcg-Screenshot%202025-04-09%20at%2011.31.12%E2%80%AFAM%20(1).png)

![Screenshot 2025-04-09 at 11.29.36 AM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/dDnx3VQ-Screenshot%202025-04-09%20at%2011.29.36%E2%80%AFAM.png)

Like tag distributions, Feature Flag distributions shows you aggregate percentages and counts of all flag values associated with an issue. This is useful for seeing the impact of flags across an error group, rather than a single error. For example, you may notice a 5% rolled out flag is 100% enabled in your issue, suggesting it's something to dig into. 

These Feature Flags are captured on error events through our [Evaluation Tracking](https://docs.sentry.io/product/issues/issue-details/feature-flags/#evaluation-tracking) integrations. If you've also instrumented [Change Tracking](https://docs.sentry.io/product/issues/issue-details/feature-flags/#change-tracking), clicking a specific flag will show you its change history and timestamps. 

![Screenshot 2025-04-09 at 12.16.11 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/1uaFR7A-Screenshot%202025-04-09%20at%2012.16.11%E2%80%AFPM.png)
