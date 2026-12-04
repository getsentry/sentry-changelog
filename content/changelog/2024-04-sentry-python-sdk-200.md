---
title: Sentry Python SDK 2.0.0
slug: sentry-python-sdk-200
id: clvl348bh0002bdetvgmeqj7u
summary: "Sentry Python SDK 2.0.0 is live!\r\n\r\nTo upgrade to Sentry SDK 2.0 see our [migration guide](https://docs.sentry.io/platforms/python/migration/1.x-to-2.x).\r\n\r\nNew Features\r\n- Additional integrations will now be activated automatically if the SDK detects the respective package is installed: Ariadne, ARQ, asyncpg, Chalice, clickhouse-driver, GQL, Graphene, huey, Loguru, PyMongo, Quart, Starlite, Strawberry.\r\n- Added new API for custom instrumentation: `new_scope`, `isolation_scope`. See the [Deprecated](https://github.com/getsentry/sentry-python/releases#deprecated)  section to see how they map to the existing APIs."
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/rOgb1MI-1223-DTSD-439-debugging-hub-python.jpg
categories:
  - PYTHON
  - SDKS
published: false
date: '2024-04-29T14:58:44.381Z'
author: steven.eubank@sentry.io
---

Sentry Python SDK 2.0.0 is live!

To upgrade to Sentry SDK 2.0 see our [migration guide](https://docs.sentry.io/platforms/python/migration/1.x-to-2.x).

**New Features**
- Additional integrations will now be activated automatically if the SDK detects the respective package is installed: Ariadne, ARQ, asyncpg, Chalice, clickhouse-driver, GQL, Graphene, huey, Loguru, PyMongo, Quart, Starlite, Strawberry.
- Added new API for custom instrumentation: `new_scope`, `isolation_scope`. See the [Deprecated](https://github.com/getsentry/sentry-python/releases#deprecated)  section to see how they map to the existing APIs.
