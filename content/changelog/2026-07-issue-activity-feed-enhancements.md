---
title: Issue Activity Feed Enhancements
slug: issue-activity-feed-enhancements
id: lvn0vjys8zv6qyrlu7v1y1jb
summary: 'Your issue activity feed and external links now give you real-time status updates, including linked PRs, so you can quickly see the status of an issue and who’s working on it. '
categories:
  - ISSUES
broadcastCategory: feature
published: true
date: '2026-07-28T22:50:54.632Z'
author: allison.rogers@sentry.io
---

Your issue activity feed and external links now give you real-time status updates, including linked PRs, so you can quickly see the status of an issue and who’s working on it. This includes pull request status, resolution details, user attribution, and when an agent like Seer is driving the process.
![Activity Feed 1.jpg](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Activity%20Feed%201-ueUni8vx2II5MrQK2OaQ4GeI7tx5vW.jpg)
Now, pull request activity is:
- **Real-time**: Open, closed, and merged state is synced.
- **Attributed**: Every PR event shows who took the action.
- **Clear on agent involvement**: When Seer opens a PR, it’s attributed to Seer, so it's obvious if a fix may still require a human review. 
- **Linked**: External pull requests are connected directly to the issue, so you can jump straight to the source.

Additionally, issues now resolve only when the fix ships to production, not just when a PR merges. The [commit must be associated with a release](https://docs.sentry.io/product/releases/associate-commits/), and "Resolved in release" links straight to that commit or PR. Every other linked PR stays visible for context, so you have context without the need to check GitHub.
