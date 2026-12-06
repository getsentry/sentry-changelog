---
title: Autofix can now use your Seer connectors
slug: autofix-uses-seer-connectors
summary: Autofix can now pull from your organization's Datadog, Google Cloud, Grafana, Linear, and Supabase connections when it looks for a root cause and fix.
categories:
  - AI
  - Seer
broadcastCategory: feature
published: false
---

When Autofix looks for a root cause and fix, it can now pull from your organization's [Datadog](https://docs.sentry.io/integrations/debugging/datadog-seer/), [Google Cloud](https://docs.sentry.io/integrations/debugging/gcp-seer/), [Grafana](https://docs.sentry.io/integrations/debugging/grafana-seer/), [Linear](https://docs.sentry.io/integrations/debugging/linear-seer/), and [Supabase](https://docs.sentry.io/integrations/debugging/supabase-seer/) connections. It uses only organization-level connections, never personal ones.

Set them up on the [Seer Connectors](https://sentry.io/orgredirect/organizations/:orgslug/settings/seer/connectors) page. More in the [Seer documentation](https://docs.sentry.io/product/ai-in-sentry/seer/).
