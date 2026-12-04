---
title: User Feedback Spam Filtering
slug: user-feedback-spam-filtering
id: clwh28mo60002krmuwtb9bsf2
summary: Sentry will now auto-detect feedback submissions likely to be spam and route them to a separate folder, which spares you from a notification while improving the quality of your inbox. You can also manually categorize feedback as spam or not spam, or opt-out of this feature.
categories:
  - REPLAY
published: true
date: '2024-06-03T21:04:03.445Z'
author: andrew.liu@sentry.io
---

A few weeks ago, we made the [User Feedback widget](https://blog.sentry.io/introducing-user-feedback-the-easiest-way-to-connect-with-your-users/) generally available, which provides a way for your end-users to submit bug reports at anytime. Now, **Sentry will auto-detect feedback submissions likely to be spam and route them to the "Spam" folder on the User Feedback page.** This feature is enabled by default to improve the quality and actionability of the feedback in the main list. To improve the quality of your alerts, feedback that's labeled as spam will bypass any User Feedback Alert Rule, so you only get notified when it matters.

![spam-folder-2.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/VKh0rpo-spam-folder-2.png)

You can also manually mark feedback as spam with the "Mark as Spam" button. 

![bulk-action.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/3A9EArs-bulk-action.png)

To make automatic spam detection possible, we use a Large Language Model that classifies messages. This language model is internal to Google Cloud Platform and no data is stored or persisted. This is part of our existing [sub-processor agreement](https://sentry.io/legal/dpa/#subprocessors). If you’d like to opt out of spam detection, turn off "Enable Spam Detection" in [Settings](https://sentry.io/orgredirect/organizations/:orgslug/settings/) > Projects > [Project Name] > User Feedback.
