---
title: NestJS SDK Beta Released
slug: nestjs-sdk-beta-released
id: cm0mgzs8a000235ri3j2x5g5h
summary: The NestJS SDK is now officially in beta, starting with the [8.28.0 release](https://github.com/getsentry/sentry-javascript/releases) of our SDK.
image: https://storage.googleapis.com/sentry-docs-changelog/i6GLE0Q-NestJs%20Sentry%20Meta%20(2).png
categories:
  - JAVASCRIPT
  - SDKS
published: true
date: '2024-09-03T13:36:59.038Z'
author: nico.hrubec@sentry.io
---

The NestJS SDK is now officially in beta, starting with the [8.28.0 release](https://github.com/getsentry/sentry-javascript/releases) of our SDK.

The beta release contains the following updates:
- Setting up is now done using a global module and depending on your application either (1) a global filter or (2) a decorator you can add to your existing global filters. You can find examples in the [docs](https://docs.sentry.io/platforms/javascript/guides/nestjs/#use).
- Noise reduction by filtering expected exceptions like HttpExceptions and RpcExceptions.
- Automatic tracing for interceptors, pipes, guards, exception filters and middleware.

The plan going forwards includes:
- Adding instrumentation to the @nestjs/cache-manager.
- Currently automatic tracing only works on @Injectable decorated classes. We plan to make this more robust, covering cases where there is no @Injectable decorator present.

Further potential improvements are tracked in our [NestJS SDK issue](https://github.com/getsentry/sentry-javascript/issues/12504).

For details on how to use the SDK, check out the [docs](https://docs.sentry.io/platforms/javascript/guides/nestjs/). Any feedback/bug reports are greatly appreciated. Please reach out on [GitHub](https://github.com/getsentry/sentry-javascript/issues/new/choose).
