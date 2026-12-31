---
title: AI Agent Monitoring — Open Beta
slug: ai-agent-monitoring--open-beta
summary: We've just given AI agent monitoring a major upgrade — bringing tracing, tool visibility, model performance, and deep context into one place so you can quickly see what broke, where, and why.
categories:
  - AI/ML
  - INSIGHTS
  - Tracing
date: '2025-06-26T13:32:59.956Z'
updated: 2026-12-31
author: sasha.blumenfeld@sentry.io
---

**Update (December 31, 2026):** Sentry renamed AI Agent Monitoring to Agent Tracing. [Agent Tracing became generally available](https://sentry.io/changelog/agent-tracing-is-now-ga/) in September 2026.

---

We've just given a major update to AI agent monitoring — bringing tracing, tool visibility, model performance, and deep context into one place so you can quickly see what broke, where, and why.
![Screenshot 2025-06-25 at 9.59.02 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/nCgBSts-Screenshot%202025-06-25%20at%209.59.02%E2%80%AFPM.png)

This new release gives you full visibility into every agent run with:
- **Execution breakdowns**: See system prompts, user input, model calls, tool usage, and final output — step by step.
- **Model performance**: Track token usage, latency, and error rates, filterable by model and version.
- **Tool insights**: View usage patterns, durations, and failures to debug slow or broken tool calls.
- **Error grouping**: Automatically clusters similar failures to cut noise and speed up debugging.

It also includes a new simplified trace view that displays only AI-relevant spans, as well as improvements to the way we display AI span attributes like prompts and tool calls. 

With everything tied into tracing, you get a full-stack view of your app — seeing model behavior alongside frontend replays, backend API spans, and release metadata in a single trace.

**How to get started**

Agent Monitoring is available to all Sentry users. to get started, install or update to the latest SDK version:
- Python SDK >= 2.31.0 
- JavaScript SDK >= 9.32.0

And use one of the supported integrations:
- [Vercel AI SDK](https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/integrations/vercelai/
)  (JS)
- [OpenAI Agents SDK](https://docs.sentry.io/platforms/python/integrations/openai-agents/)  (Python)
- Native OpenAI SDK support coming soon.

Read more in our [post](https://blog.sentry.io/sentrys-updated-agent-monitoring/) or head to [docs ](https://docs.sentry.io/product/insights/agents/).

Questions? Feedback? Join the conversation in [Discord](https://discord.com/channels/621778831602221064/1349050507926175805)  or the discussion in [GitHub](https://github.com/getsentry/sentry/discussions) .
