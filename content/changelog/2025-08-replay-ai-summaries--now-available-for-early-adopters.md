---
title: Replay AI Summaries – Now Available for Early Adopters
slug: replay-ai-summaries--now-available-for-early-adopters
id: cmdy1vk7m0001iujvfn9ry3ls
summary: Replay summaries, now available for early adopter let you quickly understand what happened in user sessions without having to watch the entire replay. Each summary provides a clear narrative and structured chapters, allowing you to jump straight to important moments and debug faster.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/ZpuT0r8-0625-blog-ai-pr-review-test.jpg
categories:
  - AI/ML
  - REPLAY
  - Seer
published: true
date: '2025-08-05T15:14:36.743Z'
author: sasha.blumenfeld@sentry.io
---

Session Replay helps you see exactly what led up to an issue — but even short sessions can take time to watch. That’s why we’ve added a faster way to understand what happened.

Available under the Summary tab of any [Replay](http://sentry.io/orgredirect/explore/replays), you’ll see a quick written overview of the user’s session, along with structured chapters that walk through each part of the experience—all in plain language.

Summaries help you make sense of the session at a glance, so you can jump straight to what matters and only watch the parts you care about.

**What you'll see**

- A session summary that captures the overall flow of the user's experience
- A set of chapters, each covering a meaningful segment of the session (e.g., login page, form submission, error)
- The ability to expand any chapter to view the exact breadcrumbs behind it
![Screenshot 2025-08-04 at 10.56.26 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/poorl10-Screenshot%202025-08-04%20at%2010.56.26%E2%80%AFPM.png)

Sentry builds these narratives using deep context from across the session — not only the breadcrumbs, but also signals from the Console and Network tabs. We’re not just summarizing surface-level logs — we’re drawing from a full picture of what the browser and user were doing to tell a story that’s actually useful for debugging.

**Feedback welcome**

You can give a thumbs up or down on the summary and this will prompt our feedback widget so we can hear from you. We’re using that signal to fine-tune what makes a summary truly helpful.

**How to get it**

This feature is available to organizations that already have Session Replay installed and...
- are part of our Early Adopters (General Settings > "Early Adopter" toggled on)
- have AI features enabled (General Settings > "Show Generative AI Features" toggled on)
