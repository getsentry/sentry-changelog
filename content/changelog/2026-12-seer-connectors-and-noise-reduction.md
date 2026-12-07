---
title: Seer can now use your connectors and help you reduce noise
slug: seer-connectors-and-noise-reduction
summary: Seer can now pull from your organization's Linear, Supabase, Grafana, Google Cloud, and Datadog connections when it looks for a root cause and fix, and it can help you clean up noisy issues and alerts.
categories:
  - AI
  - Seer
broadcastCategory: feature
published: false
---

## Use your connectors to find root causes and fixes

When Seer looks for a root cause and fix, it can now pull from your organization's [Linear](https://docs.sentry.io/integrations/debugging/linear-seer/), [Supabase](https://docs.sentry.io/integrations/debugging/supabase-seer/), [Grafana](https://docs.sentry.io/integrations/debugging/grafana-seer/), [Google Cloud](https://docs.sentry.io/integrations/debugging/gcp-seer/), and [Datadog](https://docs.sentry.io/integrations/debugging/datadog-seer/) connections. It uses only organization-level connections, never personal ones.

Set them up on the [Seer Connectors](https://sentry.io/orgredirect/organizations/:orgslug/settings/seer/connectors) page.

## Reduce the noise

Seer can now act on your Sentry setup, not just tell you what's wrong. Ask it to clean up stale or duplicate issues, tune noisy alerts, or set up ownership rules. It looks at your real data, suggests changes, and makes them once you approve.

Try these prompts:

**Clean up the issue stream**

> Clean up my issue stream for [project]. Find unresolved issues that are stale (no events in 30 days), low impact (many events, few users), or duplicates. Show me a list with event count, users affected, last seen, and what you'd do: resolve, archive until escalating, or merge. Don't change anything until I approve.

**Tune my alerts**

> Review my alerts for [project]. For each one, show how often it fired in the last 30 days. Flag alerts that are noisy, duplicate each other, or fire on non-production environments, and suggest a specific fix for each. Also flag high-impact issues that no alert would catch. Don't change anything until I approve.

More in the [Seer documentation](https://docs.sentry.io/product/ai-in-sentry/seer/).
