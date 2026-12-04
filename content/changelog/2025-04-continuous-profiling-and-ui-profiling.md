---
title: Continuous Profiling and UI Profiling
slug: continuous-profiling-and-ui-profiling
id: cm9n40z4j0001uziemotib60u
summary: 'Continuous Profiling and UI Profiling are now generally available. These products replace our previous Profiling offering, and offer focused support for two key use cases: optimizing backend performance and infrastructure cost using Continuous Profiling, and improving the quality of frontend user experience on browser and mobile using UI Profiling. '
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/JxEL3Fs-CleanShot%202025-04-18%20at%2011.18.08%402x.png
published: true
date: '2025-04-18T18:21:19.674Z'
author: indragie.karunaratne@sentry.io
---

**Continuous Profiling** and **UI Profiling** are now generally available. 

These products replace our previous Profiling offering, and offer focused support for two key use cases: optimizing backend performance and infrastructure cost using Continuous Profiling, and improving the quality of frontend user experience on browser and mobile using UI Profiling. 

- The previous 30-second duration limit no longer applies — profiles can be arbitrarily long, making it possible to profile servers 24/7 or profile entire user sessions on the backend
- A new [“Aggregate Flamegraph”](https://docs.sentry.io/product/explore/profiling/#aggregate-flamegraph-tab) tab that gives you a birds eye view of performance across an entire project, without having to scope to a single transaction.
- New `startProfiler` and `stopProfiler` APIs that provide direct, manual control over when the profiler is running
- New `profileLifecycle` configuration option that allows you to choose between the `manual` lifecycle (for direct start/stop control) or an optional `trace` lifecycle that automatically starts profiling when there is an active root span
- New `profileSessionSampleRate` configuration option that provides session-scoped sampling, replacing the previous
- Simplified in-product onboarding guide
- [New pricing](https://docs.sentry.io/pricing/), billed by Continuous Profile Hours and UI Profile Hours
- Continuous Profiling is available for Node.js and Python. UI Profiling is available for iOS/macOS and Android. More platforms will follow soon.

If you are a new user, see the updated [Set Up guide](https://docs.sentry.io/product/explore/profiling/getting-started/). 

If you are an existing Profiling user, see the [migration guide](https://docs.sentry.io/product/explore/profiling/continuous-ui-profiling-migration-guide/) for guidance on how to migrate your instrumentation and start using Continuous Profiling and UI Profiling.
