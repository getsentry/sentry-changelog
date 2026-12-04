---
title: Seer Agent now manages more of Sentry for you and connects to external telemetry
slug: seer-agent-updates
id: xob31au7s78buh84wa6j7mnb
summary: Seer agent just got a lot more powerful. Now you can have the agent manage more of your Sentry projects for you and integrate third-party data sources, like Datadog and Google Cloud Platform, to help you better diagnose issues.
categories:
  - AI
  - Seer
published: true
date: '2026-09-29T15:11:49.966Z'
author: peter.mccarron@sentry.io
---

Seer agent just got a lot more powerful. Now you can have the agent manage more of your Sentry projects and integrate third-party data sources to help you better diagnose issues.

## **A better AI Assistant**  

Seer Agent can now write to Sentry through the [Sentry API](https://docs.sentry.io/api/) instead of just reading from it. That means you can ask it to:

* Set up [custom dashboards and widgets](https://docs.sentry.io/product/dashboards/custom-dashboards/)  
* Create [monitors and alerts](https://docs.sentry.io/product/monitors-and-alerts/monitors/)  
* [Assign, resolve, and archive](https://docs.sentry.io/product/issues/states-triage/) issues  
* Save [explore queries and issue views](https://docs.sentry.io/product/issues/issue-views/)

![monitor-creation.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/monitor-creation-oF1Oaweqr1BTNcCDY5i9y4Z1OFN75q.png)

Seer Agent uses the same permissions you already have, and it'll ask before doing anything it doesn't have the write scope for. None of that access carries over between chats.

## **Reading data from outside Sentry**

Seer Agent can now pull in infrastructure data from [Datadog](http://docs.sentry.io/integrations/debugging/datadog-seer/) and [Google Cloud Platform](http://docs.sentry.io/integrations/debugging/gcp-seer/) through the new [Seer Connectors](https://sentry.io/orgredirect/organizations/:orgslug/settings/seer/connectors) screen, and use it alongside your Sentry data to diagnose issues.

![seer-connectors.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/seer-connectors-DZvYAzbDvFHcnSrkm218kd7qOlgGWu.png)

Important note: these connections run on API keys, not OAuth, so set them up with a key that already has access to the environments you need.

Try it in the Sentry UI or through the [Slack integration](https://sentry.io/orgredirect/organizations/:orgslug/settings/integrations/slack). Seer Agent is in beta and free for all users — more in the [Seer documentation](https://docs.sentry.io/product/ai-in-sentry/seer/).
