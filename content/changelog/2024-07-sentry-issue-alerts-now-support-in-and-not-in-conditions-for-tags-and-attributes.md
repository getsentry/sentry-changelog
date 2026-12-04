---
title: Sentry issue alerts now support `IN` and `NOT IN` conditions for tags and attributes
slug: sentry-issue-alerts-now-support-in-and-not-in-conditions-for-tags-and-attributes
id: clyxlhva900031zfq6wy992bq
summary: Sentry issue alerts now support `IN` and `NOT IN` conditions for tags and attributes
categories:
  - Alerts
  - ISSUES
  - Notifications
published: true
date: '2024-07-23T15:45:13.235Z'
author: nathan.hsieh@sentry.io
---

Issue alerts are now configurable with IN/NOT IN filter conditions for both event attributes and tags.

This allows users to include or exclude multiple attribute or tag values at once - such as "for events emitted from environments IN \{X, Y, Z\}" and/or "for events with a level NOT IN \{A, B, C\}", which can be useful if you want to set a single alert for a group of non-conflicting tags or attributes rather than needing to configure each value independently.

Note: filter values should be comma separated (eg. "tag1, tag2, tag3")

![Screenshot 2024-07-22 at 1.22.01 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/-cDIurc-Screenshot%202024-07-22%20at%201.22.01%E2%80%AFPM.png)

For more information on issue alert "IF" condition filters, see [our docs](https://docs.sentry.io/product/alerts/create-alerts/issue-alert-config/#if-conditions-filters)

Happy alerting!
