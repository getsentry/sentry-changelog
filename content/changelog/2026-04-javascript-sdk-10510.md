---
title: 'JavaScript SDK 10.51.0: Nitro SDK now in beta'
slug: javascript-sdk-10510
id: cmol84sx30002b3fqqt1e5n1k
summary: Sentry's JavaScript SDK 10.51.0 introduces a new `@sentry/nitro` SDK in beta and adds trace propagation across Cloudflare Workers RPC calls. Plus middleware spans for nested Hono route groups, LangGraph instrumentation and customizable Feedback errors.
categories:
  - JAVASCRIPT
  - RELEASES
  - SDKS
published: true
date: '2026-04-30T14:58:06.157Z'
author: sigrid.huemer@sentry.io
---

Version 10.51.0 of the Sentry JavaScript SDKs is now available. Highlights from this release:

- **New `@sentry/nitro` SDK in beta**

   First-class Sentry support for Nitro applications, with HTTP handler and error instrumentation, middleware tracing, request isolation, and build-time source map uploading via `withSentryConfig`. Read more in the [Nitro SDK readme](https://github.com/getsentry/sentry-javascript/blob/develop/packages/nitro/README.md).


- **Trace propagation across Cloudflare RPC calls** 

   Trace context now flows across Cloudflare Workers RPC calls, connecting traces between Workers and Durable Objects. This is opt-in via `enableRpcTracePropagation: true` in your SDK configuration.

- **Breaking change for `@sentry/hono/node` (alpha)**

   The `sentry()` middleware no longer accepts configuration options. Instead, configure the SDK by calling `Sentry.init()` in a dedicated instrumentation file that runs before your application code. See the [Hono SDK readme](https://github.com/getsentry/sentry-javascript/blob/develop/packages/hono/README.md) for the new setup.


- **Improved support for Hono Route Groups** 

   The Hono SDK now creates middleware spans for nested route groups, giving you better visibility into sub-app routing.


- **LangGraph instrumentation** 

   The SDK now instruments `createReactAgent` from LangGraph, giving you visibility into agent runs alongside your other AI telemetry.


- **Customized Feedback errors**

   The Feedback widget now supports customizing error messages shown to users.


Many additional fixes and improvements across core, browser, server, and framework SDKs. See [full release notes](https://github.com/getsentry/sentry-javascript/releases/tag/10.51.0)
