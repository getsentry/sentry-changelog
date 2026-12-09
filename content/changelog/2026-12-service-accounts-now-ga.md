---
title: Service Accounts now GA
slug: service-accounts-now-ga
summary: Service Accounts let you create credentials that aren't tied to a specific user, with finer-grained permissions than Organization or Personal Tokens.
categories:
  - Security
  - API
broadcastCategory: feature
published: true
date: 2026-12-09
author: benjamin.coe@sentry.io
---

Service Accounts allow you to create credentials that aren't tied to a specific user. They support more fine-grained permissions than Organization or Personal Tokens.

Some notable benefits of Service Account tokens over our other token types:

- They can be scoped to specific projects.
- You can set an expiry on tokens, reducing risk for one-off or short-lived tasks.

Service Accounts are particularly useful for building external automations that interact with Sentry. Because these tokens aren't tied to a specific user, their permissions remain independent from the user who created them. This is useful for organization-owned automations, like [Claude scheduled tasks](https://code.claude.com/docs/en/routines).

![Creating a token for a Service Account, with scope and expiration options](/img/changelog/2026-12-service-account-token.webp)

## Get started

1. Visit [**Settings ❯ Service Accounts**](https://sentry.io/orgredirect/organizations/:orgslug/settings/service-accounts/).
2. Click **New Service Account**.
3. Choose the projects and permissions you'd like to associate with the Service Account.
4. Click **Create Token** to create a secret token your external tool can use to authenticate.

Read the [Service Account docs](https://docs.sentry.io/organization/service-accounts/) to learn more.
