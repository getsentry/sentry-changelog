---
title: Sentry JavaScript SDK 9.13.0
slug: sentry-javascript-sdk-9130
id: cm9k0wp9k0005bmug9ttmjctp
summary: Sentry's JavaScript SDK version 9.13.0 includes new features and fixes for Sentry Logging, MCP instrumentation, Cloudflare, Bun, and more!
published: true
date: '2025-04-16T14:26:54.935Z'
author: aprasad@sentry.io
---

Version `9.13.0` of the Sentry JavaScript SDKs is [now available](https://github.com/getsentry/sentry-javascript/releases/tag/9.13.0). Some new features:

- Support for the [winston logging library](https://github.com/winstonjs/winston) for [Sentry's new logging functionality](https://github.com/getsentry/sentry-javascript/discussions/15916)
- Brand new instrumentation for MCP (`@modelcontextprotocol/sdk` library) via a new `wrapMcpServerWithSentry` method
- Console instrumentation support for Cloudflare and Next.js Edge Runtime SDKs
- Support for the new `Bun.serve` APIs introduced with Bun `1.2.6` and above, fixing some longstanding issues with the existing `Bun.serve` Sentry instrumentation
- [Multiple fixes and improvements](https://github.com/getsentry/sentry-javascript/releases/tag/9.13.0)  to core, browser and server SDKs.
