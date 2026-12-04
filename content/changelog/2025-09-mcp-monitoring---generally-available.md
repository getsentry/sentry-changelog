---
title: MCP Monitoring - Generally Available
slug: mcp-monitoring---generally-available
id: cmfvlk5op00026drjlgkvt0yr
summary: 'Sentry''s MCP server monitoring gives you visibility into protocol usage, client activity, traffic, tool calls, and performance. Now available for all Sentry plans. '
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/e-ZCmZE-0825-ai-agent-hero.jpg
published: true
date: '2025-09-22T22:51:36.011Z'
author: sasha.blumenfeld@sentry.io
---

MCP server monitoring is now GA. You can instrument most server-side JavaScript SDK based MCP servers with one line of instrumentation code within your MCP SDK implementation wrapMcpServerWithSentry(McpServer).

![Screenshot 2025-09-22 at 1.43.37 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Yg6kl1U-Screenshot%202025-09-22%20at%201.43.37%E2%80%AFPM.png)

Once enabled, Sentry will show you:
- Transport usage (HTTP, SSE, stdio, etc.)
- Client activity (which client made the request)
- Tool calls and resources (arguments, results, latency, failures)
- Performance metrics (duration, throughput, error rate)

This makes it easier to debug request failures, identify slow calls, and spot usage anomalies without stitching logs and metrics together.
