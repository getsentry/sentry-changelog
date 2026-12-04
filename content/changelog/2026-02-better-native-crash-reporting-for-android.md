---
title: Better Native crash reporting for Android
slug: better-native-crash-reporting-for-android
id: cmlqmnlby0003lasi7sv50w9g
summary: 'We''ve added Tombstone support for enhanced Native crash reporting on Android '
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/mRhk3BE-1124_DTSD-1341-mobile-hero.jpeg
categories:
  - ANDROID
  - ERROR MONITORING
  - MOBILE
published: true
date: '2026-02-17T13:47:49.150Z'
author: roman.zavarnitsyn@sentry.io
---

The new Tombstone integration leverages Android's [ApplicationExitInfo](https://developer.android.com/reference/android/app/ApplicationExitInfo#REASON_CRASH_NATIVE)  to capture native crashes out-of-process, providing richer crash data than the NDK integration alone. This includes multi-threaded stack traces, Android Runtime frame integration, and client-side symbolication for system libraries — all with safer collection that reduces the risk of crashing during crash handling.

![tombstone_stacktrace-4REUWIVC.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/kogKN6M-tombstone_stacktrace-4REUWIVC.png)

Enable it via `AndroidManifest.xml`: 
```xml
<meta-data android:name="io.sentry.tombstone.enable" android:value="true" />
```
or via `SentryOptions`:
```kotlin
options.isTombstoneEnabled = true
```

The integration can work alongside the existing NDK integration for full version coverage, or serve as a standalone replacement if your app doesn't include custom native code.

*The integration is available in the Android SDK version 8.32.0 or above.*

Check our [docs](https://docs.sentry.io/platforms/android/configuration/tombstones/) out for more details.
