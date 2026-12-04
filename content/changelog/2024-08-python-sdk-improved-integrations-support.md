---
title: Python SDK Improved Integrations Support
slug: python-sdk-improved-integrations-support
id: clztlxh2u0002a3ou65gzwb4m
summary: "We have recently added a few new integrations to our Python SDK, and made it easier for users to configure which integrations they want activated as well.\r\n\r\nWorking with open source projects has the benefit of allowing engineers at Sentry to work with other developers who are excited to contribute to our code base. We have such contributors to thank for adding Dramatiq, Litestar and Ray integrations. All of which are now available with the [2.13.0 release]( https://github.com/getsentry/sentry-python/releases/tag/2.13.0) of the Python SDK."
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/GlebmBo-1223-DTSD-439-debugging-hub-python.png
categories:
  - PYTHON
  - SDKS
published: true
date: '2024-08-14T14:22:24.349Z'
author: steven.eubank@sentry.io
---

We have recently added a few new integrations to our Python SDK, and made it easier for users to configure which integrations they want activated as well.

Working with open source projects has the benefit of allowing engineers at Sentry to work with other developers who are excited to contribute to our code base. We have such contributors to thank for adding Dramatiq, Litestar and Ray integrations. All of which are now available with the [2.13.0 release]( https://github.com/getsentry/sentry-python/releases/tag/2.13.0) of the Python SDK.

- Dramatiq is a background tasks library, add `DramatiqIntegration()` to your `integrations` list, see our [docs](https://docs.sentry.io/platforms/python/integrations/dramatiq/#configure) to learn more.
- Litestar is an ASGI framework, add `LitestarIntegration()` to your `integrations` list, see our [docs](https://docs.sentry.io/platforms/python/integrations/litestar/#configure)  to learn more.
- Ray is a popular compute framework, commonly used to scale AI workload, to enable add `RayIntegration()` to your `integrations` list, and see our [docs](https://docs.sentry.io/platforms/python/integrations/ray/#configure)  to learn more.

Now with these integrations added to the evergrowing list of supported libraries, it is a good time to address that we have improved the ability for developers to disable integrations they do not want to use. It is easier than ever before to only use the integrations you want. To learn how check out our [docs](https://docs.sentry.io/platforms/python/integrations/#disabling-integrations).
