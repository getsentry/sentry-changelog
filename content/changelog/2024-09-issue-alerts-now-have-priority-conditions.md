---
title: Issue alerts now have priority conditions
slug: issue-alerts-now-have-priority-conditions
id: cm11afmnb0002hf1j4tkyqz2r
summary: 'Default Sentry alerts now account for priority, resulting in fewer alerts from trivial and less actionable problems. '
categories:
  - Alerts
  - ISSUES
published: true
date: '2024-09-16T23:12:42.776Z'
author: snigdha.sharma@sentry.io
---

Default alerts in Sentry have been updated to use our new high priority conditions. This allows users to have Sentry pre-filter the issues to notify on, thereby reducing alert noise for high-volume projects. 

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/KCY6Ey4-image.png)

When Sentry receives an event, it assigns a priority to the issue based on the event's log level (for error issues) or actionability (for non-error issues like performance). For Business customers, the priority calculation is enhanced with more predictive indicators. To learn more, check out our [blog post](https://blog.sentry.io/cancel-the-issue-noise/).

This priority is used to determine whether to notify users for an issue - a high priority issue is likely to be actionable and may require immediate attention, such as ERROR and FATAL events. 

Sentry also monitors the volume of events for existing issues and bumps the priority if there's a surge of events for a particular issue. The "Sentry marks an existing issue as high priority" condition will notify users if the escalation results in an existing issue being labeled as high priority. 

See [docs](https://docs.sentry.io/product/issues/issue-priority/) to learn more about how Sentry determines issue priority.

Happy fixing!
