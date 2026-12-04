---
title: GitHub secret scanning notifications
slug: github-secret-scanning
id: cmjitxqlz0001wfa6f8sxfbo3
summary: Sentry is now a GitHub secret scanning partner.
published: true
date: '2025-12-30T12:27:13.030Z'
author: alex.tarasov@sentry.io
---

We're excited to announce that Sentry is now a GitHub Secret Scanning partner.

Here's [how it works](https://docs.github.com/en/enterprise-cloud@latest/code-security/secret-scanning/secret-scanning-partnership-program/secret-scanning-partner-program#the-secret-scanning-process): if you accidentally commit a Sentry user token or org auth token to a public GitHub repository, or a Gist, GitHub will detect it and notify us. We'll then send you an email alert so you can take immediate action to revoke the exposed token and keep your account secure.

Here is how an email might look:
![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/VuBoZkU-image.png)

This is just one more way we're working to help keep your Sentry account safe. If you receive one of these emails, please act quickly to rotate your credentials!

But please, never commit your secrets.
