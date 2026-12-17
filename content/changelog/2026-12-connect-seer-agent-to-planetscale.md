---
title: Connect Seer Agent to PlanetScale
slug: connect-seer-agent-to-planetscale
summary: You can now connect Seer Agent to your PlanetScale organizations, so Seer can use your query insights, branch metrics, and schemas alongside your Sentry data.
categories:
  - AI
broadcastCategory: feature
date: 2026-12-17
author: dhrumil.parekh@sentry.io
---

Seer Agent can now pull in context from [PlanetScale](https://docs.sentry.io/integrations/debugging/planetscale-seer/). Set it up through the [Seer Connectors](https://sentry.io/orgredirect/organizations/:orgslug/settings/seer/connectors) page, and use it alongside your Sentry data to diagnose issues.

With PlanetScale connected, Seer can read query insights, query errors, branch metrics, and schemas for the databases in your PlanetScale organizations, for example to rank the slowest queries on a branch or check a table's schema while debugging a slow endpoint.

![Seer Agent answering a question about p90 latency for a PlanetScale database](/img/changelog/2026-12-seer-agent-planetscale.png)

The connection is read-only and shared across your Sentry organization, so individual users don't need to connect their own PlanetScale accounts.
