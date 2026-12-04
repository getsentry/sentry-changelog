---
title: Issue Webhooks for Regressed and Escalating State changes
slug: issue-webhooks-for-regressed-and-escalating-state-changes
id: clvvqgzy90001pkundj1z6avq
summary: Issue webhooks will now send information for unresolved state changes for both regressed and escalating states. A Sentry Issue becomes unresolved when it regresses and changes from resolved->unresolved
categories:
  - INTEGRATIONS
published: true
date: '2024-05-07T21:55:32.410Z'
author: dhrumil.parekh@sentry.io
---

Issue webhooks will now send information for **unresolved** state changes for both regressed and escalating states. 

- Regressed state change occurs when a resolved Issue is marked unresolved due to another error occurrence
- Escalating state change occurs when an archived issue is marked escalating since it's seeing a spike in error count

You don't need to take any action if your internal or public integration has already subscribed to [Issue Webhooks](https://docs.sentry.io/product/integrations/integration-platform/webhooks/issues/). You will automatically start receiving webhooks for this new ***unresolved*** type. If you want to get started with using these webhooks please read our [docs](https://docs.sentry.io/product/integrations/integration-platform/)
