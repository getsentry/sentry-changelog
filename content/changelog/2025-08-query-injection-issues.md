---
title: Query Injection Issues
slug: query-injection-issues
id: cme3azngk00016perhglr5pyl
summary: 'Sentry looks for potential query injection vulnerabilities in your database queries  '
categories:
  - ISSUES
published: false
date: '2025-08-08T20:53:40.868Z'
author: richard.roggenkemper@sentry.io
---

Sentry will now raise query injection issues when it detects values taken directly from an incoming request being incorporated into a database query. Unsanitized interpolation of user input can lead to SQL injection and related attacks.

Please check out the [docs](https://docs.sentry.io/product/issues/issue-details/query-injection-issues/)  to learn more
