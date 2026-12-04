---
title: Link multiple Sentry orgs to the same GitHub account
slug: github-multi-org-linking
id: cmbihexkt00011syaszbu0dmd
summary: Users with multiple Sentry orgs can now link to the same GitHub account
published: true
date: '2025-06-06T17:04:29.649Z'
author: alessandro.segala@sentry.io
---

You can now connect your GitHub organization with multiple Sentry orgs, allowing each Sentry org to [access data from GitHub](https://docs.sentry.io/organization/integrations/source-code-mgmt/github/)  and get benefits including: see source code and [commit information](https://docs.sentry.io/product/issues/suspect-commits/) in issues, support for [code owners](https://docs.sentry.io/product/issues/ownership-rules/#code-owners) to automatically assign issues to developers, or allow all your Sentry orgs to use [Seer](https://sentry.io/product/seer/) our new AI agent that root causes any issues and suggests a fix for you. 

This unblocks scenarios such as:

- Businesses with multiple, separate Sentry orgs, for billing or organizational purposes
- Sentry customers with one organization in the US and one in the EU, for data residency requirements
- Consulting businesses operating on behalf of Sentry customers

This feature is available to all Sentry users on a Business or Enterprise plan and works with GitHub cloud. It is not enabled for GitHub Enterprise Server today.

In case you needed some proof.. here are two unique Sentry Orgs. And look at that! They're connected to the same GitHub organization. Also for bonus points, and while I cant show this in a screenshot, the Sentry org on the left is actually storing their Sentry data in the EU. 

![Untitled presentation.jpg](https://cslswue7zohm4cat.public.blob.vercel-storage.com/AKVZ5FM-Untitled%20presentation.jpg)
