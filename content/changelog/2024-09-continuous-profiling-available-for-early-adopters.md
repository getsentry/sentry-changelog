---
title: Continuous Profiling — available for early adopters
slug: continuous-profiling-available-for-early-adopters
id: cm0otjraw0004ul72twvjfq00
summary: 'Continuous Profiling is now in early access. Capture longer-running profiles, ideal for monitoring things with unpredictable runtimes like ML training jobs and lengthy API calls. Get constant code-level visibility to find and fix issues as they happen. '
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/EhDrl_Y-profiling-page-hero.jpg
categories:
  - IOS
  - NODE.JS
  - PROFILING
  - PYTHON
published: true
date: '2024-09-05T22:36:09.396Z'
author: sasha.blumenfeld@sentry.io
---

Continuous profiling is available for early adopters. With this update, we now support collecting profiling data beyond the previous 30 second limit. Whether you're training machine learning models, running big data analysis, or have long-running API requests, continuous profiling gives you constant visibility into the performance of your code. Plus, profiles are no longer tied to transaction lifecycles—you’re in control with new start/stop APIs in the SDK. 

![Screenshot 2024-09-04 at 3.54.11 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/6v3_-_I-Screenshot%202024-09-04%20at%203.54.11%E2%80%AFPM.png)

With continuous profiling you can:

- Debug faster with the exact functions and lines of code causing performance bottlenecks
- Monitor your app performance in every environment, including in production, with minimal overhead 
- Visualize hot code paths in flame graphs to help optimize resource consumption

Continuous profiling is currently available for all native [iOS](https://docs.sentry.io/platforms/apple/guides/ios/profiling/#continuous-profiling), [Node.js](https://docs.sentry.io/platforms/javascript/guides/node/profiling/#enable-continuous-profiling), and [Python](https://docs.sentry.io/platforms/python/profiling/#enable-continuous-profiling) projects. Check out our [docs](https://docs.sentry.io/product/explore/profiling/) to get started.
