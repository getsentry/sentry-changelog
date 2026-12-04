---
title: Android/Java SDK v8.0.0-beta.2
slug: androidjava-sdk-v800-beta2
id: cm3o04h4u0001l0ja4m9mrjqt
summary: The latest beta release of the Sentry Java SDK is live with version 8.0.0-beta.2. It includes improvements to automatically capture more data from popular libraries and frameworks.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/rdrvbTc-otel-observatory-hero.jpg
published: true
date: '2024-11-19T09:35:50.818Z'
author: alexander.dinauer@sentry.io
---

The latest beta release of the Sentry Java SDK is live with version [8.0.0-beta.2](https://github.com/getsentry/sentry-java/releases/tag/8.0.0-beta.2). It includes improvements to automatically capture more data from popular libraries and frameworks.
- Including support for `graphql-java` version 22
- Our `sentry-opentelemetry-agent` has been completely reworked to work much more natively with the Sentry SDK. The OpenTemetry Agent has lots of auto instrumentation which can now be combined with our Tracing API. ([read more](https://docs.sentry.io/platforms/java/migration/7.x-to-8.0#installing-sentry-opentelemetry-agent))
- Further we've simplified the API by introducing a more intuitive way to track different parts of your system independently. [read more](https://docs.sentry.io/platforms/java/migration/7.x-to-8.0#behavioral-changes)

Important to note, the new **minimum required Android SDK** level for all Android modules is now **21**.

We've added [more sample applications](https://github.com/getsentry/sentry-java/tree/8.x.x/sentry-samples) that showcase how to combine Sentry and OpenTelemetry.
