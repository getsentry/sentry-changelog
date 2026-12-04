---
title: Introducing Trace-Related Issues
slug: introducing-trace-related-issues
id: clzre0lh50001za6yrfko78qj
summary: A trace-related issue enables you to discover another issue within the same trace. Seeing that another issue occurred close to your error provides helpful debugging context so you can find a fix sooner.
categories:
  - ISSUES
published: true
date: '2024-08-13T12:13:46.354Z'
author: armenzg@sentry.io
---

When only two issues happen in the same trace, Sentry will display a trace-related issue. A trace-related issue is a different issue that occurred within the same trace as the event in view ([learn more](https://docs.sentry.io/product/issues/issue-details/#trace-related-issues)). This is useful for understanding the context of the current issue and may help you identify its root cause. The related issue UI allows you to navigate between two associated events quickly.

![image (1).png](https://storage.googleapis.com/sentry-docs-changelog/lo1z7mc-image%20(1).png)
