---
title: Debug Hydration Errors with our Diff Tool - Now Generally Available
slug: debug-hydration-errors-with-our-diff-tool---now-generally-available
id: cm18c8h6300023pgcr3gollti
summary: See the differences between client-rendered and server-rendered HTML when hydration occurs on your app to debug the problem faster and improve your site's web performance.
categories:
  - JAVASCRIPT
  - REPLAY
published: true
date: '2024-09-18T22:28:36.531Z'
author: angela.jiang@sentry.io
---

Hydration errors are a React-specific problem that happen when the initial client UI does not match what was rendered on the server. They can result in extra work for the browser, and a slower page load experience for users.

To help you better debug hydration errors, we have created a diff tool that helps you spot the differences between client-rendered and server-rendered HTML when hydration occurs on your app. If you have Session Replay enabled, Sentry will detect hydration errors and bring them into your issue stream. 

![Replay - Hydration Error Diff Tool (4).gif](https://storage.googleapis.com/sentry-docs-changelog/3lnIVeE-Replay%20-%20Hydration%20Error%20Diff%20Tool%20(4).gif)

In every hydration error issue, we provide:

- Image slider tool: allows for comparing the two page states by overlaying the images on top of each other. Click and drag the purple line to reveal one image or the other
- Side-by-side image tool: view images side-by-side to see large chunks of the page that may differ.
- HTML diff: a basic HTML comparison. It is useful if the hydration error is caused by hidden DOM nodes, different attributes on a DOM node, or there's mismatched content below the fold.

In addition, detected hydration errors will appear in the breadcrumbs of your Session Replay view, and you can open the diff tool directly within the replay. 

The prerequisites for this feature is to ensure you have [Session Replay](https://docs.sentry.io/product/explore/session-replay/web/getting-started/) installed if you have not already for your React-based project.

For more information, check out our [docs](https://docs.sentry.io/product/issues/issue-details/replay-issues/hydration-error/) .

Note: hydration error issues based on replay data do not consume errors quota. [See here](https://docs.sentry.io/platforms/javascript/session-replay/issue-types/#configuring-hydration-errors) for more information.
