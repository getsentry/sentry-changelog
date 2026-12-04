---
title: More Context in Slack Alerts
slug: more-context-in-slack-alerts
id: cluaqi22b00017re0ttc8n7s4
summary: "We've improved the context and formatting of Slack alerts to help developers get necessary context without leaving their messaging channels\r\n\r\n"
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/Rpnz7LM-Screenshot%202024-03-28%20at%209.40.02%20AM.png
categories:
  - INTEGRATIONS
published: true
date: '2024-03-28T16:25:19.842Z'
author: dhrumil.parekh@sentry.io
---

Here's a list of changes we made to Issue alerts that get sent to Slack

- Event and User Counts will be displayed for Issues with more than 1 event to help developers gauge impact of regressions or recurring Issues
- Suggested Assignees and Suspect Commits will show up when available for an Issue
- Tags are shown in a more compact key:value format to reduce the vertical space taken
- Alerts include the project name
- Archive action provides additional options to let you choose how you want to archive the issue
- Assign action is now a freeform search letting you easily search and assign an Issue from Slack itself
- Add notes to your Issue alerts so you can include information like rulebook URLs

![Screenshot 2024-03-28 at 9.40.02 AM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/DFyIYRQ-Screenshot%202024-03-28%20at%209.40.02%20AM.png)
