---
title: Organization-level Data Forwarding is now available
slug: organization-level-data-forwarding-is-now-available
id: cmiyrkyp30001kzba917r1vep
summary: We've renewed first-party support for data forwarding and migrated users onto organization-level configuration. You can now forward your errors across projects to Splunk, Segment and Amazon SQS with a single settings change.
categories:
  - BUSINESS
  - INTEGRATIONS
  - STATS
published: true
date: '2026-02-09T20:24:33.192Z'
author: leander.rodrigues@sentry.io
---

Long-time users of Sentry may be familiar with plugins, a legacy system for integrations on which Sentry had built data forwarding. Plugins were configured on a project-by-project basis, and were lacking a central interface for managing multiple configurations. If you've previously integrated with Splunk, Segment or Amazon SQS, your integrations were built on this deprecated platform.

We've now widely released Data Forwarders, a re-tooled, organization-level configuration for these providers that will seamlessly replace the legacy version with a few new features:
- Data forwarders support a global configuration, meaning projects can directly share a single source of truth for tokens/parameters
- Project Overrides allow for per-project granularity; disable individual projects for maintenance, override single config fields, ignore certain projects
- Auto-enrollment will allow new projects created in your organization to automatically adopt the global forwarding configuration
- Global Shut-off will allow your organization to disable forwarding entirely across all projects with a single change

![List of Data Forwarders with varied adoption](https://cslswue7zohm4cat.public.blob.vercel-storage.com/qzmZBEw-data-forwarder-list.png)
![List of Project Overrides in many States](https://cslswue7zohm4cat.public.blob.vercel-storage.com/f7Jxg-8-data-forwarder-overrides.png)

The new Data Forwarders system is a drop-in replacement for the deprecated plugins, and customers with existing configurations have already been migrated to the new system. 
To manage your Data Forwarders, head to **Settings > Data Forwarding**.

For more information on the new data forwarding implementation, check out [the docs](https://docs.sentry.io/organization/integrations/data-forwarding/).
