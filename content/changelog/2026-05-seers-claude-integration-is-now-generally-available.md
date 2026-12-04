---
title: Seer’s Claude integration is now generally available
slug: seers-claude-integration-is-now-generally-available
id: cmp370l1m0004avvfgcc7ke7g
summary: "Trigger Claude to fix bugs using Seer’s root cause\r\n"
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/dLx34qg-Seer_Helps_FullSize.jpeg
published: true
date: '2026-05-13T16:04:40.801Z'
author: lindsay.piper@sentry.io
---

Seer can trigger Claude to fix bugs automatically.

Our Claude Agent integration is now generally available. When Seer finds a bug, it uses all the context Sentry has about the issue to find the root cause. Now it can automatically trigger Claude to write the fix and create a PR for you.

![claude-agent-install-1-7JZCBBMK.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/eWjqxII-claude-agent-install-1-7JZCBBMK.png)


Get started:

Go to [platform.claude.com/dashboard](http://platform.claude.com/dashboard) and create an API key for your workspace.
In Sentry, navigate to [Settings > Integrations](https://sentry.io/settings/integrations/) and search for **Claude Agent.**
Enter your API key. If your workspace isn't "default" or you want to use a specific environment, update those fields, then save.

Now, you will start seeing **Send to Claude Agent** in the dropdown when Seer root cause analysis completes, or as an agent option in [Seer automation settings.](https://sentry.io/orgredirect/organizations/:orgslug/settings/seer/projects/)

[Check out the docs for more](http://docs.sentry.io/organization/integrations/coding-agents/claude/)
