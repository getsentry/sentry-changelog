---
title: AI Conversations Now in Open Beta
slug: conversations-beta
id: cmpfm9gdg0001qbwl6k39y7ja
summary: Conversations is now in open beta for all Sentry users. It gives you a readable view into past sessions with your agent, showing the full exchange of messages and tool calls so you can understand exactly what happened during each session.
categories:
  - AI/ML
  - Agent Monitoring
published: true
date: '2026-05-21T17:30:29.745Z'
author: sasha.blumenfeld@sentry.io
---

[Agent monitoring](https://docs.sentry.io/ai/monitoring/agents/) traces already show you what your agent did. Conversations now organizes those traces into something you can actually read.
![801fd815977c6d42de892399bc5c7f1469ca6c2f79560d145f5717688ea7f816.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/mzSoxZI-801fd815977c6d42de892399bc5c7f1469ca6c2f79560d145f5717688ea7f816.png)
In open beta for all Sentry users, Conversations gives you a readable view into past sessions with your agent, showing the full exchange of messages and tool calls so you can understand exactly what happened during each session.
Each conversation groups spans by `gen_ai.conversation.id` — so whether a user talked across multiple traces or multiple conversations happened inside one trace, you get a clean chat-style timeline of every message, tool call, and response.
![bd574467c4a23f3b90ee0b0ff78903a3ded7a7855b81536a614af4a5d6e6d578.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/jyyb1M8-bd574467c4a23f3b90ee0b0ff78903a3ded7a7855b81536a614af4a5d6e6d578.png)

To get started: 
- Enable Tracing with the Sentry SDK configured for your AI agent project. Follow the Agent Monitoring [getting started guide ](https://docs.sentry.io/ai/monitoring/agents/getting-started/) if you haven't already.
- Set a conversation ID on your spans. Sentry groups spans into conversations using the gen_ai.conversation.id attribute. You can set this manually by calling `Sentry.setConversationId(conversationId)` . [Learn more](https://docs.sentry.io/ai/monitoring/conversations/#conversation-id) 
- Then head to [Explore > Conversations](http://sentry.io/orgredirect/explore/conversations) to start seeing your conversations.

[Check out the docs](https://docs.sentry.io/ai/monitoring/conversations/) for more.
