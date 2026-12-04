---
title: Rage Click Issues - General Availability Release
slug: rage-click-issues
id: cltq63uwq00029dxk049spdw9
summary: Are users smashing buttons on your site expecting something to happen? Now you can get alerted to rage clicks within Sentry to take action on them as soon as they occur. With [rage click issues](https://docs.sentry.io/product/issues/issue-details/replay-issues/), you can get all the handy workflow components that come with Sentry issues to triage your rage clicks (i.e., resolve, assign, archive, etc.) as well as the debugging context needed to resolve them.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/VWacXdk-replay.jpg
categories:
  - ISSUES
  - REPLAY
published: true
date: '2024-03-13T23:42:23.419Z'
author: jasmin.kassas@sentry.io
---

Are users smashing buttons on your site expecting something to happen? Now you can get alerted to rage clicks within Sentry to take action on them as soon as they occur. With [rage click issues](https://docs.sentry.io/product/issues/issue-details/replay-issues/), you can get all the handy workflow components that come with Sentry issues to triage your rage clicks (i.e., resolve, assign, archive, etc.) as well as the debugging context needed to resolve them.

![Screenshot 2024-03-13 at 3.12.01 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/GRgPQX4-Screenshot%202024-03-13%20at%203.12.01%E2%80%AFPM.png)

📝 Bookmark [this link](https://sentry.io/orgredirect/organizations/:orgslug/issues/?query=is%3Aunresolved+issue.category%3Areplay&referrer=replay-trial-email&statsPeriod=90d)  to see a complete list of rage click issues as they come in. 

These are the prerequisites to create rage click issues for your organization:

1. Your organization needs to have [sent replay events](https://docs.sentry.io/product/session-replay/getting-started/) 
2. JavaScript SDK (or related framework) version of [7.60.1](https://github.com/getsentry/sentry-javascript/releases/tag/7.60.1) or higher

If you have the default project alert set up (titled "Send a notification for new issues"), you will receive rage click alerts. If you don't, follow these steps to get alerted:

1. Create a [New Alert Rule](https://sentry.io/alerts/new/issue/)  in Sentry
2. Scroll to the "Set conditions" section and set the "IF" filter to ``The issue's category is equal to… "Replay"``
3. Choose which actions to perform in the “THEN” filter
4. Add an alert name and owner


To turn off rage click issues, go to your Settings > Projects > *Select relevant project* > Replays (Under "Processing" heading) > Toggle off "Create Rage Click Issues".

Please share any feedback you have and report bugs by [opening by an issue](https://github.com/getsentry/sentry/issues/new/choose) .
