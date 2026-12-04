---
title: Tree Compare tool for understanding Hydration Errors
slug: tree-compare-tool-for-understanding-hydration-errors
id: cm3rw61xd000214fstt2s2zp4
summary: The tree compare tool helps diagnose hydration errors in React by identifying and time stamping DOM mutations, with detailed context for debugging.
categories:
  - JAVASCRIPT
  - REPLAY
published: true
date: '2024-11-21T22:40:16.207Z'
author: angela.jiang@sentry.io
---

Hydration errors are a React-specific problem that happen when the initial client UI does not match what was rendered on the server. They can result in extra work for the browser, and a slower page load experience for users.

The new tree compare tool identifies and lists DOM nodes that were added, removed, or had attributes changed. It shows each page change and its timestamp, allowing you to trace it in the context of a hydration error. 

For example, at timestamp 1732089574790 (1.7 seconds after the replay started), a mutation occurred where 39 nodes were added, 2 had attributes changed, and 4 were removed. CSS selectors are provided for each node to help identify the changed components. Keep mind mind that some changes may occur outside the React render tree and might not cause hydration errors.

![image.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/X5mUfs4-image.png)

For more information, check out our [docs](https://sentry-docs-nc8v0r313.sentry.dev/product/issues/issue-details/replay-issues/hydration-error/#tree-compare).

Note: hydration errors can come into your issue stream either as regular error events, or they could be detected inside a replay and converted into an issue by the server. Read more about [configuring hydration errors](https://sentry-docs-nc8v0r313.sentry.dev/platforms/javascript/session-replay/issue-types/) to learn about the differences.
