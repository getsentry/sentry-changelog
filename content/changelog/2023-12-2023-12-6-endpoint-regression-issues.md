---
title: Endpoint Regression Issues
slug: 2023-12-6-endpoint-regression-issues
id: clsa4pd6t004u1tnv7utcmcx0
summary: Sentry monitors the p95 of your top endpoints in your backend projects and creates issues for sustained regressions. This is limited to specific transaction...
categories:
  - BACKEND
  - ISSUES
  - PERFORMANCE
published: true
date: '2023-12-06T18:57:23.000Z'
---

Sentry monitors the p95 of your top **endpoints** in your backend projects and creates issues for sustained regressions. This is limited to specific transaction ops. See [docs](https://docs.sentry.io/product/issues/issue-details/performance-issues/endpoint-regressions/) for more info.

This is a whole new type of performance issue that automatically highlights metrics that get worse over time.
