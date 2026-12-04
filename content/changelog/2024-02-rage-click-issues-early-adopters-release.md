---
title: Rage Click Issues - Early Adopters Release
slug: rage-click-issues-early-adopters-release
id: clsi1jyrg0008f7i403kaz13w
summary: 'Identify signs of user frustration with rage click issues in Sentry - a series of rapid clicks on an the same unresponsive element. '
categories:
  - EARLY ACCESS
  - REPLAY
published: true
date: '2024-02-11T21:53:04.137Z'
author: dgriesser@sentry.io
---

Identify signs of user frustration with rage click issues in Sentry - a series of rapid clicks on an the same unresponsive element. 

Back in August, we introduced [rage clicks to our Replays page, ](https://blog.sentry.io/introducing-rage-and-dead-click-detection-for-session-replay/)and in October we [grouped them by selector](https://changelog.getsentry.com/announcements/top-selectors-with-rage-and-dead-clicks-in-session-replay) for quick insights. Now with our latest changes for early adopters, you can get all the handy workflow components that come with Sentry issues to triage your rage clicks (i.e., resolve, assign, archive, etc.) as well as being alerted on them so you can take action as soon as they occur.

![rage-click-issues-early-adopters-release-1.jpg](https://cslswue7zohm4cat.public.blob.vercel-storage.com/-s68YDw-rage-click-issues-early-adopters-release-1.jpg)

These are the prerequisites to ensure we** *create* **rage click issues for your organization:

1. Your organization needs to have[ sent replay events](https://docs.sentry.io/product/session-replay/getting-started/)
2. JavaScript SDK (or related framework) version of [7.60.1](https://github.com/getsentry/sentry-javascript/releases/tag/7.60.1) or higher
3. Your organization needs to be an Early Adopter (Adjust this in "[Organization Settings](https://sentry.io/orgredirect/settings/:orgslug/organization/)" in app)

To set up** *alerting ***for rage clicks, do the following steps:

1. Create a [New Alert Rule](https://sentry.io/alerts/new/issue/) in Sentry.
2. Scroll to the "Set conditions" section and set the "IF" filter to `The issue's category is equal to… "Replay"`.
3. Choose which actions to perform in the “THEN” filter.
4. Add an alert name and owner.

To ***turn off*** rage click issues, go to your Settings > Projects > *Select relevant project > *Replays (Under "Processing" heading) > Toggle off "Create Rage Click Issues".

Please share any feedback you have on this [GitHub issue ](https://github.com/getsentry/sentry/issues/60826)and report bugs by [opening by an issue](https://github.com/getsentry/sentry/issues/new/choose).
