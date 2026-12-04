---
title: Search logs with regular expressions
slug: search-logs-with-regular-expressions
id: gg3475jjqqhr372x75zazn14
summary: "Sentry Logs search now supports regular expressions (regex), so that you can search log lines that match a pattern, not just by the exact text. \r\n"
categories:
  - Logs
broadcastCategory: feature
published: true
date: '2026-10-09T18:41:35.124Z'
author: allison.rogers@sentry.io
---

Sentry Logs search now supports regular expressions (regex), so that you can search log lines that match a pattern, not just by the exact text. 

Searching by *contains* only works well when you know the exact text you are looking for. When you only know the shape of the log, regex search lets you describe the pattern you are looking for and returns only the lines that match.

In Explore → Logs, filter on any string attribute, click the operator dropdown, and select *matches regex*. 

Here are a few examples:  

- Find timeouts of any duration: `message://^Timeout after \d{3,}ms//`
- Catch several phrasings of one failure: `message://(?i)(connection timeout|lost connection|deadline exceeded)//`
- Exclude noisy errors: `!message://(ConnectionReset|ReadTimeout)Error//`
- Focus on one part of your codebase: `code.file.path://^src/(payments|billing)//`

![Filter Logs by Message Patterns Using Regex.gif](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Filter%20Logs%20by%20Message%20Patterns%20Using%20Regex-ERoBfAPACpUiuSdrkRCQ01Eu9Jebwg.gif)

Regex search is especially useful for logs you didn't write yourself, like logs from your database or a third-party library, or for answering questions you didn't think of when you set logging attributes.

Patterns use RE2 syntax, are case-sensitive by default (start with `(?i)` to ignore case), and can be up to 64 characters. Learn more about regex search in our [logs docs](https://docs.sentry.io/concepts/search/#regular-expressions-logs-only).
