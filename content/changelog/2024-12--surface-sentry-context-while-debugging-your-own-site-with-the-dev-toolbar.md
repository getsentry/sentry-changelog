---
title: ' Surface Sentry Context While Debugging Your Own Site with the Dev Toolbar'
slug: '-surface-sentry-context-while-debugging-your-own-site-with-the-dev-toolbar'
id: cm4rcoayn0002hzot2c1iom52
summary: "The Dev Toolbar, now in open beta, is a floating widget in your web app, offering meaningful Sentry insights for the specific page being viewed.   With three different **page-aware** panels: Issues, Feedback and Feature Flags, you can quickly surface relevant actionable issues when you have the most context for understanding them: as you browse your own site. \r\n"
categories:
  - BETA
  - ISSUES
published: true
date: '2024-12-16T18:10:47.641Z'
author: jasmin.kassas@sentry.io
---

The Dev Toolbar, now in open beta, is a floating widget in your web app, offering meaningful Sentry insights for the specific page being viewed.   With three different **page-aware** panels: Issues, Feedback and Feature Flags, you can quickly surface relevant actionable issues when you have the most context for understanding them: as you browse your own site. 

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/cW3_apo-image.png)

The Dev Toolbar contains the following panels: 

- Issues: your highest priority frontend [issues](https://docs.sentry.io/product/issues/) for the page you are currently viewing.
- Feedback: shows you the most recent user feedback messages for the page you are on, so you can more easily contextualize user feedback coming from  [Sentry’s User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget).
- Feature Flags: quickly view and locally override feature flags that your team has enabled for your web application, so you can verify their behavior and observe the impact they might have on errors.

To learn more about how to add the Dev Toolbar on your website and across any environment (local, staging, and production), see [here](https://docs.sentry.io/product/dev-toolbar/setup/) .
