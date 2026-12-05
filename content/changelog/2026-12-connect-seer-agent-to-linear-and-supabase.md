---
title: Connect Seer Agent to Linear and Supabase
slug: connect-seer-agent-to-linear-and-supabase
summary: You can now connect Seer Agent to your Linear workspace and Supabase organization, so Seer can use your Linear issues and Supabase logs and metrics alongside your Sentry data.
categories:
  - AI
broadcastCategory: feature
published: true
date: 2026-12-04
author: dhrumil.parekh@sentry.io
---

Seer Agent can now pull in context from [Linear](https://docs.sentry.io/integrations/debugging/linear-seer/) and [Supabase](https://docs.sentry.io/integrations/debugging/supabase-seer/). Set them up through the [Seer Connectors](https://sentry.io/orgredirect/organizations/:orgslug/settings/seer/connectors) page, and use them alongside your Sentry data to diagnose issues.

With Linear connected, Seer can read issues, projects, and comments in your workspace, for example to find which Sentry issues don't have a Linear ticket yet.

![Seer Agent finding the Sentry issues that don't have a Linear ticket yet](/img/changelog/2026-12-seer-agent-linear.png)

With Supabase connected, Seer can query your project logs and check current infrastructure and Postgres metrics, for example to find why your database keeps dropping connections.

![Seer Agent using Supabase logs to explain why a database keeps terminating connections](/img/changelog/2026-12-seer-agent-supabase.png)
