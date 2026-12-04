---
title: Sentry for Cloudflare Workers
slug: 2023-9-28-sentry-for-cloudflare-workers
id: clsa4qtag00ek1tnvu3vwxq82
summary: The new Cloudflare Worker-Sentry integration automatically sends errors, exceptions and console.log() messages from your Cloudflare Worker to Sentry with no...
categories:
  - INTEGRATIONS
  - TEAM
published: true
date: '2023-09-28T20:42:27.000Z'
---

The new Cloudflare Worker-Sentry integration automatically sends errors, exceptions and `console.log()` messages from your Cloudflare Worker to Sentry with no code changes required.

You can also configure [sampling](https://docs.sentry.io/platforms/javascript/configuration/sampling/#configuring-the-transaction-sample-rate) to control the volume of events you want sent to Sentry. This includes selecting the sample rate for different status codes and exceptions.

Read the [docs](https://developers.cloudflare.com/workers/observability/sentry-integration/) to learn how you can start monitoring your Cloudflare Workers
