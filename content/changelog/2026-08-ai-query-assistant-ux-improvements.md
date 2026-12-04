---
title: AI Query Assistant UX Improvements
slug: ai-query-assistant-ux-improvements
id: ozlkb43dposm52ornou646if
summary: Updates to the AI Query Assistant now makes it easier to track query generation, recover from errors, and regenerate suggestions in Explore.
categories:
  - Explore
  - Seer
published: true
date: '2026-08-12T17:46:02.608Z'
author: nicholas.deschenes@sentry.io
---

Sentry’s AI Query Assistant, powered by [Seer](https://docs.sentry.io/product/ai-in-sentry/seer/) , lets you search your traces and spans using natural language instead of building structured queries by hand. Type a question like "slowest API calls in the last hour" into the Explore search bar and Seer translates it into a query, returning matching telemetry. We've made several UX improvements to make the assistant easier to discover and use.
We've added a status indicator and error states while Seer is building a query. Previously, you could dismiss the search dialog without realizing a query suggestion was being generated.
Not happy with the result? There's now a button to regenerate or dismiss the query suggestion.

![Query Assistant displaying generated query.](https://cslswue7zohm4cat.public.blob.vercel-storage.com/screenshot-14-05-purple-framed-tight-PkYRQ33nnX7ZqVCFzqLVyUT6KLwP2U.png)

If you want to learn more, visit our docs about the [Query Assistant](https://docs.sentry.io/product/ai-in-sentry/#query-assistant) .
