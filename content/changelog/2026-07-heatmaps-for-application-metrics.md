---
title: Heatmaps for Application Metrics
slug: heatmaps-for-application-metrics
id: kn1dxbhz5ifnviukjsffdgqt
summary: Application Metrics now support heatmap visualizations
categories:
  - DASHBOARDS
  - METRICS
published: true
date: '2026-07-16T19:06:15.719Z'
author: benjamin.coe@sentry.io
---

Heatmaps are a new visualization for Application Metrics that let you see both the distribution of metric values and how those distributions change over time.

They’re useful for spotting patterns that other visualizations can miss, such as:

* Whether increases in latency correlate with bursts of requests.
* Whether distinct user cohorts are experiencing dramatically different latencies.

To use Heatmaps:

* Choose a **[distribution](https://docs.sentry.io/product/metrics/#distributions)** type metric.
* Choose **Heatmap** from the visualization dropdown.

Heatmaps are also available in [Custom Dashboards](https://docs.sentry.io/product/dashboards/#custom-dashboards) when using the Application Metrics dataset.

![better-blurple-screenshot.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/better-blurple-screenshot-TPqEqZ5tOGycQjIs1AFwMhYR9qMbga.png)

Want heatmaps for other datasets, like logs or traces? Or have other feedback? Reach out on [Discord](https://sentry.io/community/).

Application Metrics is available to every Sentry user. Read the [setup docs](https://docs.sentry.io/product/metrics/getting-started/) for your language.
