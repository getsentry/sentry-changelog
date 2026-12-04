---
title: React Component Names is Now Available
slug: react-component-names-is-now-available
id: clv732u320004umnsgjtu6uc9
summary: If you're using React and having a hard time deciphering CSS selectors, use our new component name plugin.
categories:
  - JAVASCRIPT
  - PERFORMANCE
  - REPLAY
  - SDKS
published: true
date: '2024-04-19T20:33:08.058Z'
author: catherine.lee@sentry.io
---

Are you using React and having a hard time deciphering CSS selectors? We added an option in our bundler plugins to annotate your output DOM with their respective frontend component names, so that you can see those names instead.

Here are the steps to get this installed:
1. Upgrade your SDK to 7.91.0
2. Install Sentry's [bundler plugin](https://www.npmjs.com/package/@sentry/bundler-plugin-core) for the bundler used by your project. Please note that this option currently isn't supported for esbuild.
3. Add `reactComponentAnnotation: { enabled: true }` to the Sentry bundler plugin in your bundler's config

For more information on how this works, [see our documentation](https://docs.sentry.io/platforms/javascript/guides/react/features/component-names/).

The component names will be used in breadcrumbs, spans, dead clicks, and rage clicks across Performance, Session Replay and Issues.
![Screenshot 2024-04-19 at 3.55.26 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/jRQeq30-Screenshot%202024-04-19%20at%203.55.26%E2%80%AFPM.png)![Screenshot 2024-04-19 at 4.02.16 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/7vAfTME-Screenshot%202024-04-19%20at%204.02.16%E2%80%AFPM.png)![Screenshot 2024-04-19 at 4.02.55 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/GghcNwY-Screenshot%202024-04-19%20at%204.02.55%E2%80%AFPM.png)
If you have any feedback or encounter issues setting this up, [please open a GitHub ticket](https://github.com/getsentry/sentry-javascript/issues/new/choose).
