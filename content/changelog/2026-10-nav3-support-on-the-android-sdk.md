---
title: Nav3 Support on the Android SDK
slug: nav3-support-on-the-android-sdk
id: deci6fb2lk9thtkxwavlariu
summary: "The Android SDK can now instrument Nav3 back stacks to capture navigation transactions, breadcrumbs, screen names, and more.\r\n"
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/sentry-navigation-3-wbCltfbWNlyAevNfSXKwe3yyskSKzF.jpeg
categories:
  - ANDROID
  - BETA
  - MOBILE
platform:
  - android
broadcastCategory: feature
published: true
date: '2026-10-13T14:51:14.751Z'
author: adam.brown@sentry.io
---

Sentry now supports [Jetpack Navigation 3](https://developer.android.com/guide/navigation/navigation-3) 🎉

Starting with Sentry Android SDK 8.60.0, you can use `SentryNavEffect` alongside your `NavDisplay` to record navigation transactions, breadcrumbs, screen names, and back stack context as users move around your app. 

Configure the data you want captured via `SentryNavOptions` and view it in Sentry.

*Navigation transaction captured by the Sentry Android SDK:*
![changelog-nav-transaction.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/changelog-nav-transaction-Z7D2CeL6jUlqADjuXdOyZUCDNI8c89.png)

*Sentry event reported after an exception:*
![changelog-backstack-context.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/changelog-backstack-context-RrBnMVE0dnL2YhoWL3KFv5i8OTrmsF.png)

The initial release is experimental and covers single-stack apps. The data it produces should be familiar from our Nav2 integration – but now with additional back stack context support!

See the [Navigation for Android docs](https://docs.sentry.io/platforms/android/integrations/navigation/) for additional details.
