---
title: React 19 Support
slug: react-19-support
id: clxf5vvpf0002xnn89m2m6tuz
summary: 8.6.0 of the Sentry React and Next.js SDKs add support for React 19 and  its new error handling hooks. This means that Sentry will automatically attach your component stack to every new error, making it easy to know where to look in your component tree for debugging.
categories:
  - ERROR MONITORING
  - JAVASCRIPT
published: true
date: '2024-06-17T12:13:33.107Z'
author: steven.eubank@sentry.io
---

8.6.0 of the Sentry React and Next.js SDKs add support for React 19 and  its new error handling hooks. This means that Sentry will automatically attach your component stack to every new error, making it easy to know where to look in your component tree for debugging.

If you are using react-dom directly, you can define the `onUncaughtError` and `onCaughtError` hooks to get extra component related information attached to your React errors. Learn more [here](https://docs.sentry.io/platforms/javascript/guides/react/#react-19-error-reporting) .

```
import { createRoot } from "react-dom/client";

const container = document.getElementById("app");
const root = createRoot(container, {
  // Callback called when an error is thrown and not caught by an ErrorBoundary.
  onUncaughtError: Sentry.reactErrorHandler((error, errorInfo) => {
    console.warn('Uncaught error', error, errorInfo.componentStack);
  }),
  // Callback called when React catches an error in an ErrorBoundary.
  onCaughtError: Sentry.reactErrorHandler(),
  // Callback called when React automatically recovers from errors.
  onRecoverableError: Sentry.reactErrorHandler(),
});
root.render();
```
