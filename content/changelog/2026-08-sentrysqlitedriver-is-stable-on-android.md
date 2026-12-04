---
title: SentrySQLiteDriver is stable on Android
slug: sentrysqlitedriver-is-stable-on-android
id: c8ahek8svjm8aeqfc2le382l
summary: "Easily create spans with your existing AndroidX SQLiteDriver.\r\n"
categories:
  - PERFORMANCE
platform:
  - android
published: true
date: '2026-08-13T14:38:20.587Z'
author: adam.brown@sentry.io
---

SQLite queries shouldn’t be a blind spot in your mobile traces. `SentrySQLiteDriver` is now stable in the Sentry Android SDK ([8.53.0](https://github.com/getsentry/sentry-java/releases/tag/8.53.0)+), so apps using AndroidX `SQLiteDriver` can easily create spans to better understand how their SQL statements are performing.

`SentrySQLiteDriver` works with Room 2.7+ and Room 3.0+. If you use the Sentry Android Gradle Plugin 6.13.0+, Sentry can wrap Room `setDriver(...)` call sites automatically. You can also wrap your driver directly:

```kotlin
SentrySQLiteDriver.create(MySQLiteDriver())
```

Traces will show up in Sentry in real-time:

![sqlitedriver-span.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/sqlitedriver-span-MaSBSwZInoq474u1h7idMQ7JErhydL.png)

Spans require tracing to be enabled. Read the [SQLite integration docs](https://docs.sentry.io/platforms/android/integrations/room-and-sqlite/) to learn more.
