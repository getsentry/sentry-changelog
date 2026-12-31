---
title: Debug Issues Better with Feature Flag Context - Now in Beta
slug: debug-issues-better-with-feature-flag-context---now-in-beta
summary: "We've added feature flag context to issue details, providing deeper insight into the state of your application prior to an error. It can help you understand if a feature flag change is correlated with a new issue, as well as help you reproduce your users' application state at the time of an error. \r\n\r\n\r\nFeature flag insights on your error events can help you understand if a feature flag change is correlated with a new issue as well as help you reproduce your users' application state at the time of an error. \r\n\r\n"
date: '2024-12-12T21:42:56.348Z'
updated: 2026-12-31
author: jasmin.kassas@sentry.io
---

**Update (December 31, 2026):** In August 2026, Sentry announced [feature flag tracking for iOS and macOS](https://sentry.io/changelog/feature-flags-ios/). See the [full list of supported SDKs](https://docs.sentry.io/product/issues/issue-details/feature-flags/#set-up-evaluation-tracking).

---

Feature flag context provides deeper insight into the state of your application prior to an error. It can help you understand if a feature flag change is correlated with a new issue, as well as help you reproduce your users' application state at the time of an error. 

Sentry now supports reflecting feature flag details on our [Issue Details](https://docs.sentry.io/product/issues/issue-details/)  page:

- Evaluation tracking; See all feature flags evaluated on an error event, in evaluation order. They will appear in the "Feature Flag" section of the Issue Details page as a table, with "suspect" flag predictions highlighted in yellow.

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/zU0iHfQ-Screenshot%202024-12-12%20at%201.36.34%E2%80%AFPM.png)

- Change tracking: Understand feature flag changes (e.g., introducing a new flag or deleting one) in relation to the error volume of a given issue.  This audit log appears in the "event volume" chart and presents itself as a vertical line. 

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/mxwy9-A-image.png)


**Prerequisites**

Feature flag context is powered by integrations with LaunchDarkly and OpenFeature today, and requires either a Python or JavaScript project. More information can be found in our [documentation.](https://docs.sentry.io/product/explore/feature-flags/)
