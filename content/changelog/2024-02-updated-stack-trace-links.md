---
title: Updated Stack Trace Links
slug: updated-stack-trace-links
id: clsk6h6g00005vjrrydh65zp2
summary: "Stack trace links to source code and Codecov reports are incredibly useful features for developers. However, they previously required source context to be available. We now support stack trace linking for frames that lack context. These changes primarily benefit iOS, .NET, Android, and Native SDK users.\r\n\r\nThe \"Open this line in GitHub\" link will appear directly in the frame title as seen in this example. Other stack trace frames that do provide context, e.g. python, will also find their links in the same location."
categories:
  - ANDROID
  - IOS
  - ISSUES
  - MOBILE
  - UI/UX UPDATE
published: true
date: '2024-02-13T14:13:51.243Z'
author: steven.eubank@sentry.io
---

Stack trace links to source code and Codecov reports are incredibly useful features for developers. However, they previously required source context to be available. We now support stack trace linking for frames that lack context. These changes primarily benefit iOS, .NET, Android, and Native SDK users.

The "Open this line in GitHub" link will appear directly in the frame title as seen in this example. Other stack trace frames that do provide context, e.g. python, will also find their links in the same location.

![stack-trace-links-screenshot.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/RyPg5Y8-stack-trace-links-screenshot.png)
