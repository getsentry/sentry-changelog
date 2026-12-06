---
title: See when your data is still arriving
slug: see-when-your-data-is-still-arriving
summary: Explore charts now mark recent spans, logs, and metrics that are still being ingested, so a dip at the end of a chart doesn't look like a real drop. The Sentry MCP server and CLI show the same signals.
categories:
  - Explore
broadcastCategory: feature
published: false
---

[Explore](https://sentry.io/orgredirect/organizations/:orgslug/explore/traces) charts for spans, logs, and metrics now mark the most recent time buckets as incomplete while data is still being ingested. A dip at the end of a chart no longer looks like a real drop. Hover over a marked bucket to see when to check again.

Buckets that fall partly outside your retention period or the selected time range get the same marker. Supported dashboard widgets show it too.

## For your agents

Agents get the same signals:

- In the [Sentry MCP server](https://docs.sentry.io/product/sentry-mcp/), search results mark incomplete buckets and include the ingestion status. They also add a dropped-events note when at least 5% of the volume was dropped unexpectedly, with the top reasons.
- In the [Sentry CLI](https://cli.sentry.dev/), `sentry dashboard view` shows both.

This builds on [dropped-data indicators in Explore](https://sentry.io/changelog/see-when-and-why-sentry-dropped-your-data/). Learn more about [ingestion delay](https://docs.sentry.io/product/explore/) in the docs.
