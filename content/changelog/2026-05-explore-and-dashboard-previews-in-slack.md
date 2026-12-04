---
title: Explore and Dashboard Previews in Slack
slug: explore-and-dashboard-previews-in-slack
id: cmppn7xvc0001rjbt3hlz84ib
summary: Sentry's Slack integration now provides previews for additional charts.
categories:
  - INTEGRATIONS
published: true
date: '2026-05-28T15:25:56.930Z'
author: benjamin.coe@sentry.io
---

Sentry’s [Slack Integration](https://docs.sentry.io/integrations/notification-incidents/slack/) now shows previews for [Explore](https://docs.sentry.io/product/explore/) links and [Custom Dashboard](https://docs.sentry.io/product/dashboards/custom-dashboards/) time series visualizations.

Custom Dashboard charts now have a copy icon in the upper-right corner. If you see a time series you’d like to share with your peers, click the icon and paste it into Slack to generate a preview:

![dashboard-widget.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/p3LPYVk-dashboard-widget.png)

See an interesting trend in Explore? Paste the link into Slack to generate a preview:

![explore-chart.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/7sduA_8-explore-chart.png)

Note, there are a few limitations: 

* Previews don’t work with the release dataset.
* Sentry-built dashboards are not currently supported.
* Explore URLs with multiple charts show a preview for the first only.

Try out [our Slack Integration](https://docs.sentry.io/integrations/notification-incidents/slack/) and let us know what you think on [Discord](https://sentry.io/community/).
