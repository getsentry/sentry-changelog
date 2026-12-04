---
title: JS SDK provides more context on login-protected pages
slug: 2023-8-10-js-sdk-provides-more-context-on-login-protected-pages
id: clsa4qeb400bo1tnv4medjiym
summary: The new ContextLines integration is now available as an optional integration in @sentry/integrations for browser based SDKs. It adds source code from inline...
categories:
  - ERROR MONITORING
  - SDKS
published: true
date: '2023-08-10T12:29:13.000Z'
---

The new `ContextLines` integration is now available as an optional integration in `@sentry/integrations` for browser based SDKs. It adds source code from inline JavaScript of the current page’s HTML (e.g. JS in `<script>` tags) to stack traces of captured errors. The `ContextLines` integration is useful when you have inline JS code in HTML pages that can’t be accessed by Sentry’s backend, for example, due to a login-protected page.\
\
Head over to our [docs](https://docs.sentry.io/platforms/javascript/configuration/integrations/plugin/#contextlines) to learn more.
