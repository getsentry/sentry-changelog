---
title: Seer (beta) context now includes application logs
slug: seer-beta-context-application-logs
id: cmb7233u20004zfugedpfqfjy
summary: Seer, Sentry's AI debugger, now references application logs too in its context, helping it find root causes more accurately
categories:
  - AI/ML
  - AUTOFIX
  - BETA
  - Logs
  - Seer
published: true
date: '2025-05-27T23:40:03.963Z'
author: alessandro.segala@sentry.io
---

Seer, Sentry’s AI debugger, uses everything from stack traces to traces (what happened around the error), to connected trace issues (like backend errors tied to frontend bugs), profiling data, your codebases, and tags, to pinpoint the root cause of an issue—with over 90% accuracy.

With this update, Seer can also pull the **logs** you have in Sentry ([currently in open beta](https://blog.sentry.io/logs-in-sentry-open-beta/)). This means that Seer can leverage in your application logs—alongside all the other context Sentry has—to give you an even clearer picture of what’s going wrong and suggesting a fix for it.

Seer and Logs are currently free to use for all Sentry users during the beta period.

You can try Seer by opening an Issue in your Sentry dashboard, locating the "Seer" panel on the right side, and clicking on the "Find Root Cause" button

![seer-find-root-cause.webp](https://cslswue7zohm4cat.public.blob.vercel-storage.com/TLC9euA-seer-find-root-cause.webp)
