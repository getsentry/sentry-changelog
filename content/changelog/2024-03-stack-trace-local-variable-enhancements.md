---
title: Stack Trace Local Variable Enhancements
slug: stack-trace-local-variable-enhancements
id: cltq3h98a00022tnyic3f1ih3
summary: We've revamped the local variables UI in the stack trace view to make debugging a breeze!
categories:
  - ISSUES
  - UI/UX UPDATE
published: true
date: '2024-03-13T17:56:55.082Z'
author: malachi.willey@sentry.io
---

We've revamped the local variables UI in the stack trace view to make debugging a breeze! Here's what's new:

- **Data Type at a Glance**: No more squinting to figure out if `1000` is a number or a string. We've added clear data type highlighting for booleans, nulls, numbers, and strings (fully supported in Python, with limited support in other SDKs).
- **Taming the Clutter**: Large objects and arrays now start collapsed, giving you a cleaner view and letting you expand only when you need the details.
- **Highlighting Scrubbed Values**: Ever wondered why some values appear hidden in your stack trace? We've highlighted scrubbed values to show you when [data privacy rules](https://docs.sentry.io/product/data-management-settings/scrubbing/) are in play.
- **Speaking Your Language**: Boolean and null values are now displayed according to your programming language's conventions.

Want to see these improvements in action?

Make sure local variable capture is enabled in your SDK options for supported platforms (Python, PHP, Node, or Ruby). Happy debugging!

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/FyjmrY4-image.png)
