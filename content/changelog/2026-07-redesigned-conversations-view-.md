---
title: 'Redesigned Conversations view '
slug: redesigned-conversations-view-
id: bu64ib5y5zgp12jxvtzrdk95
summary: "We've redesigned the Conversations detail page under Explore > Conversations, so you can follow every message, tool call, and model response in a conversation.\r\n"
categories:
  - AI
  - AI/ML
  - Tracing
published: true
date: '2026-07-21T23:25:35.909Z'
author: tanvi.kaur@sentry.io
---

We've redesigned Conversations: the view you see when you navigate from  Explore → Conversations, so you can follow every message, tool call, and model response in an agent conversation.


Conversations builds on Sentry’s Agent Tracing, which automatically captures agent runs, tool calls, model interactions, and errors across the entire agent workflow.

**What’s new in the lists view**: A chart at the top shows high level information that makes it easier to find the chat you are looking for. Each conversation is titled now for easier identification. We've added a new data point for duration along with expanding the list of tools used in-line rather than on hover. The entire page can be filtered down from all types of chats to ones with human users vs ones that are agent to agent interactions.

You can also now save conversation lists with your preferred filters via Explore's saved queries. Save as stores your current filters (and agent). 

![UPDATED conversation lists view.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/UPDATED%20conversation%20lists%20view-tMNQsnvoVaLz9mUE7LzRfKcsTMYO7k.png)

**What's new in the details view:** Transcript and Timeline views 

**Transcript:** The Transcript view shows the full back-and-forth between user, model, and tools in a chat-style layout. Tool calls appear inline with a short input preview and duration, and long runs collapse so the conversation stays scannable. Selecting any message opens a side panel with duration, metadata such as model and cost, and the full Input, output, and attributes.

![Screenshot 2026-08-03 at 10.01.12 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Screenshot%202026-08-03%20at%2010.01.12%E2%80%AFPM-qzSGqTcD8BI52zLKtRx7HszbUlJxex.png)


**Timeline:** The Timeline view shows every span in the conversation in order, so you can spot latency, errors, and the sequence of tool calls. Clicking a span opens a side panel with additional high level data (cost, model) as well as its input, output, and attributes.

![Screenshot 2026-08-03 at 10.00.01 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Screenshot%202026-08-03%20at%2010.00.01%E2%80%AFPM-VDC3N9IxKHJHJ5Gi7zMZ0zdskT1BRc.png)

Conversations groups spans by gen_ai.conversation.id, so whether a user's session spanned multiple traces or a single trace contained several conversations, you get the full picture. 

To get started with using Conversations in Sentry, you need to first ensure you have Agent Tracing enabled:

1. Enable tracing with the Sentry SDK configured for your AI agent project. Follow the Agent Monitoring getting started guide if you haven't already.
2. Add a conversation ID on your spans. Sentry groups spans into conversations using the gen_ai.conversation.id attribute. You can set this manually, or some SDK integrations infer it automatically.

Learn more in our [agent tracing docs.](https://docs.sentry.io/ai/monitoring/agents)
