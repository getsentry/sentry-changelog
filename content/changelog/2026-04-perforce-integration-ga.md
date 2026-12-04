---
title: Sentry's Perforce Integration is now Generally Available
slug: perforce-integration-ga
id: cmolxnmgm0001xlhpn9udul7u
summary: Sentry now connects natively to Perforce P4, bringing stack trace linking, suspect commits, on-demand source context, and P4 Code Review to teams using Perforce.
categories:
  - INTEGRATIONS
published: true
date: '2026-04-30T20:30:49.758Z'
author: steve.zegalia@sentry.io
---

The Sentry + Perforce P4 integration is now generally available for all Sentry organizations. The integration connects your P4 server directly to Sentry, unlocking the same source-code-aware debugging workflows that Git-based teams have relied on for years:

**What's included:**
- **Stack trace linking**— Click from an error’s stack trace directly to the corresponding file in your Perforce P4 depot or P4 Code Review (formerly Helix Swarm) instance.
- **Commit tracking** — Associate Perforce P4 changelists with Sentry releases so you always know exactly what code shipped.
- **Suspect commits** — Sentry automatically identifies which changelists likely introduced an error, cutting your triage time.
- **Suggested assignees** — Get assignment recommendations based on changelist authorship.
- **P4 Code Review (formerly Swarm) linking** - If your team uses the P4 Code Review (formerly Helix Swarm) application for code reviews and browser-based depot browsing, Sentry links directly to your P4 Code Review instance. Stack trace links open the exact file in P4 Code Review’s web UI, so reviewers and investigators can jump from an error straight into the code without needing a local workspace.

![Screenshot 2026-04-30 at 1.27.21 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/-sowv_E-Screenshot%202026-04-30%20at%201.27.21%E2%80%AFPM.png)

**Getting started:**
- Go to Settings > Integrations > Perforce, and enter your credentials. 
- Configure code mappings to connect your Sentry projects to P4 depots. 
- **(Optional)** enable SCM source context for inline code in stack traces.

Read the [docs](https://docs.sentry.io/integrations/source-code-mgmt/perforce/) or check out the [blog](https://blog.sentry.io/perforce-integration-ga/) to get started.
