---
title: Track Release and Session Health from within Insights (Early Adopters)
slug: track-release-and-session-health-from-within-insights-early-adopters
id: cm9aerose0004f7igx8da382r
summary: "Starting today Early Adopters can view Session Health data for their frontend and mobile applications inside Insights. This data is correlated with Releases to make it easier to investigate a metrics anomaly.\r\n"
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/xgAHpwQ-SCR-20250409-jsif.png
categories:
  - EARLY ACCESS
  - INSIGHTS
  - RELEASES
  - UI/UX UPDATE
published: true
date: '2025-04-09T21:07:52.274Z'
author: ryan.albrecht@sentry.io
---

Starting today Early Adopters can view Session Health data for their frontend and mobile applications inside Insights. This data is correlated with Releases to make it easier to investigate a metrics anomalies.

 Using the new Insights pages at 'Frontend > Session Health' and 'Mobile > Session Health' you will find Session and Issue data such as User & Session counts, health session rates, and insights into new errors per release. 

Also, these timeseries charts, and more to come, are annotated with releases which let you connect the metric data, and recent code changes together to root-cause anomalies.  You can click through to open a new releases flyout and see which code changes were deployed prior to a spike in unhealthy sessions, or new issues being created. The new Release Flyout makes it quicker to jump in and see what Commits/Authors are part of a release, so you can do that digging while you’re still looking at Insights, or any page where charts exist.

Other charts throughout the app (and more to come) also include our release annotations, such as Web Vitals inside the 'Insights > Frontend > Web Vitals' page.

To become an early adopter and see these changes go to the [settings page](https://sentry.io/orgredirect/organizations/:orgslug/settings/organization/) for your organization and check the "Early Adopter" option. We look forward to any feedback you have.
