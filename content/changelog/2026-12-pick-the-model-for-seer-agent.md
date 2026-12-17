---
title: Pick the model Seer Agent runs on
slug: pick-the-model-for-seer-agent
summary: Organizations on usage-based Seer billing can now choose the model and reasoning effort for Seer Agent chats, and set an organization default that Seer Agent in Slack uses too.
categories:
  - AI
  - Seer
broadcastCategory: feature
date: 2026-12-17
---

You can now choose which model [Seer Agent](https://docs.sentry.io/product/ai-in-sentry/seer/) runs on, and how hard it thinks. Pick a bigger model and higher effort for a tricky investigation, or a smaller, faster one for quick questions. Model selection is available to organizations on usage-based Seer billing, where Seer usage is charged from [Seer credit](https://docs.sentry.io/pricing/#seer-pricing).

## Pick a model for your chat

The model picker is in the Seer Agent chat window. Choose a model, like Opus, Sonnet, or Haiku, and a reasoning effort from **Low** to **Max**. You can also choose the organization default, so your chats follow it whenever an admin changes it.

Your pick is saved, and your next new chat starts on it. Once you send the first message, the chat keeps that model until it ends. Switching models mid-chat would mean paying to reprocess the whole conversation, so to try a different model, start a new chat.

Larger models and higher effort use more tokens, so they use more Seer credit.

## Set a default for your organization

Owners and Managers can set a **Default Chat Model** in [**Settings ❯ Seer ❯ Advanced Settings**](https://sentry.io/orgredirect/organizations/:orgslug/settings/seer/advanced/). Everyone else can see the setting but can't change it.

The default applies to:

- Chats by people who haven't picked a model.
- Every conversation with [Seer Agent in Slack](https://docs.sentry.io/organization/integrations/notification-incidents/slack/), which always uses the organization default.

The default doesn't stop anyone from picking a different model in the chat window. If you don't set one, your organization uses the Sentry default, which moves to newer models over time.
