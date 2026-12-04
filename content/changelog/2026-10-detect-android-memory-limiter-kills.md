---
title: Detect Android Memory Limiter kills
slug: detect-android-memory-limiter-kills
id: cd8vww4bkpn771gygwln3bud
summary: "The Android SDK can now report process deaths caused by Android 17's Memory Limiter as fatal Sentry events.\r\n"
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/memory-limiter-y0WAb9EmxX7epXJIVLO876qB8Nxamw.jpg
categories:
  - ANDROID
  - BETA
  - ERROR MONITORING
  - MOBILE
platform:
  - android
broadcastCategory: feature
published: true
date: '2026-10-07T09:57:06.244Z'
author: adam.brown@sentry.io
---

Android 17's [Memory Limiter](https://source.android.com/docs/core/perf/memory-limiter) can silently kill apps that exceed their memory budgets, leaving developers in the dark about how users experience their apps. The experimental Memory Limiter integration for the Sentry Android SDK lets developers turn those silent terminations into reportable Sentry events:

![memory-limiter-event.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/memory-limiter-event-Dwhqxc5ry5GMYvZpU6yICP3hGtnhJ2.png)

Enable it in your AndroidManifest.xml:

```xml
<meta-data android:name="io.sentry.memory-limiter.enable" android:value="true" />
```

Or when you initialize the SDK:

```kotlin
SentryAndroid.init(this) { options ->
    options.isMemoryLimiterEnabled = true
}
```

The integration is disabled by default. It requires Sentry Android SDK 8.57.0 or later, Android 17 (API level 37) or later, and an SDK cache directory.

Read the [Memory Limiter integration docs](https://docs.sentry.io/platforms/android/configuration/memory-limiter/) to learn more.
