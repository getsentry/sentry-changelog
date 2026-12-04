---
title: User Feedback Widget is Now GA
slug: user-feedback-widget-is-now-ga
id: clvzm44pj0002cid0a51jgwbc
summary: 'End-users can submit bug reports anytime with the new widget, and Sentry will then link that to available rich debugging context, including replays, errors, and tags such as URL, so you can get to the root of the problem faster.  '
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/gH6qZh8-DTSD-855_User-Feedback-always-on.jpg
categories:
  - JAVASCRIPT
  - REPLAY
published: true
date: '2024-05-09T19:11:52.139Z'
author: jasmin.kassas@sentry.io
---

Sentry automatically detects errors thrown by your application, such as performance issues and user experience problems like rage clicks. However, there are a class of problems that **only your users can detect** -  maybe a broken link, problem with their permissions, or even something as simple as a grammatical error in copy. This is where Sentry's new and improved User Feedback widget comes in, now generally available. **End-users can submit bug reports anytime with the new widget, and Sentry will then link that to available rich debugging context**, including replays, errors, and tags such as URL. So now you don’t need to manually reproduce the error yourself, get on a call with a customer, or decode a support ticket.

![docs-user-feedback-1.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/6IPWChA-docs-user-feedback-1.png)

To [set up](https://docs.sentry.io/product/user-feedback/setup/) the new User Feedback widget, add the Feedback integration to your `Sentry.init` call:

```
Sentry.init({
  dsn: "__DSN__",
  integrations: [
     Sentry.feedbackIntegration({
      // Additional SDK configuration goes in here
      colorScheme: 'system',
     }),
  ],
});
```

For further customization of the widget, please see [our documentation](https://docs.sentry.io/platforms/javascript/user-feedback/configuration/). A prerequisite to installing the widget is a browser JavaScript SDK (or related framework) version of `7.85.0` or higher.

Once you have enabled the User Feedback widget, make sure you [set up alerts](https://docs.sentry.io/product/user-feedback/#getting-user-feedback-alerts) so you don't miss any submissions from your users.

To learn more, check out our blog post: [Introducing the User Feedback Widget– The easiest way to connect with your users](https://blog.sentry.io/introducing-user-feedback-the-easiest-way-to-connect-with-your-users/).

Please share any feedback or questions you have in [GitHub](https://github.com/getsentry/sentry/issues/new/choose) or drop us a line in [Discord](https://discord.com/invite/sentry).
