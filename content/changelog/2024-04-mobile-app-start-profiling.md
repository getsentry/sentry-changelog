---
title: Mobile App Start Profiling
slug: mobile-app-start-profiling
id: clulo8j9b0003dd7sqyavdqyb
summary: You can now configure the Sentry SDK to automatically profile pre-main execution of a mobile app after launch.
categories:
  - ANDROID
  - IOS
  - PROFILING
published: true
date: '2024-04-04T20:15:32.219Z'
author: andrew.mcknight@sentry.io
---

Previously if you looked at a flamechart of an app launch, you'd see our App Start transaction and spans, but profile data would be pretty lacking, only being able to start gathering execution data after calling `Sentry.startWithOptions`: ![Untitled-2.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/aTD5k7A-Untitled-2.png)

Now, you can get more data on what runs before `main()`, like if your code or dependencies have long-running routines in places like `+[NSObject load]`: ![Untitled-3.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/zMpeTh8-Untitled-3.png)

Check out the [Android](https://docs.sentry.io/platforms/android/profiling/#app-start-profiling) and [Cocoa](https://docs.sentry.io/platforms/apple/profiling/#enable-launch-profiling) docs for more info.
