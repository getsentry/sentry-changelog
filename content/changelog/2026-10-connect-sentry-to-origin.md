---
title: Connect Sentry to Origin
slug: connect-sentry-to-origin
id: fqxlj6kxwy08ywesslqdijh2
summary: Connect code hosted in Origin to Sentry
categories:
  - INTEGRATIONS
  - SOURCE CONTEXT
published: true
date: '2026-10-05T15:20:16.673Z'
author: peter.mccarron@sentry.io
---

Sentry now integrates with Origin. If you're hosting code on Origin, connect Sentry to get:

* **Stack trace linking** — jump from a stack frame straight to that exact line in Origin
* **CODEOWNERS** — import email-based ownership rules from your CODEOWNERS file so issues route to the right people
* **Release commit tracking** — see which commits shipped in a release and what each one changed
* **Issue linking** — start sending commit data and you can resolve issues by adding fixes `<SENTRY-SHORT-ID>` to your commit messages and PR descriptions

Install from your [Sentry integration settings](https://sentry.io/orgredirect/organizations/:orgslug/settings/integrations/). Installing from Origin works too, but you'll need Manager or Owner permissions on your Sentry organization to finish setup.

Connecting one Origin account to multiple Sentry organizations requires a Business or Enterprise plan. For more information, please read our [docs](https://docs.sentry.io/integrations/source-code-mgmt/cursor-origin/).
