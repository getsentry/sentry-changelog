---
title: Improved Usability and Legibility of Stack Traces
slug: 2023-7-31-improved-usability-and-legibility-of-stack-traces
id: clsa4qc4700ba1tnvsx4k5yl0
summary: We’ve heard your feedback on making stack traces easier to use. So, we’re shipping a set of changes to enhance the debugging experience, and make it easier...
categories:
  - ISSUES
  - UI/UX UPDATE
published: true
date: '2023-07-31T20:08:55.000Z'
---

We’ve heard your feedback on making stack traces easier to use. So, we’re shipping a set of changes to enhance the debugging experience, and make it easier for you to understand and navigate through stack traces.

* No more `System` tags: visually distinguish `In App` frames by removing the `System` tags and using coloring and font style to identify non-`In App` frames

* Toggle hidden frames: add individual toggles to non-`In App` frames to conveniently expand specific frame stacks without the need to expand the entire stack trace

![](https://cslswue7zohm4cat.public.blob.vercel-storage.com/improved-usability-and-legibility-of-stack-traces-1.jpg)

Ready to try it out? Simply click on `Show [x] more frame(s)` on any non-`In App` frame that includes hidden frames to see the new experience!

Have additional feedback or questions for the team? Please join our [GitHub discussion thread](https://github.com/getsentry/sentry/discussions/43531) to share your views.
