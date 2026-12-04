---
title: 'Autofix (Beta): end of March updates'
slug: autofix-beta-end-of-march-2025-updates
id: cm8xhw33b00037y7tctdgcpw4
summary: Support for all major programming languages, trace context for debugging distributed systems, more thorough root cause analysis, and other improvements and fixes.
categories:
  - AI/ML
  - AUTOFIX
  - ISSUES
published: true
date: '2025-03-31T20:02:52.184Z'
author: alessandro.segala@sentry.io
---

_[Autofix](https://docs.sentry.io/product/issues/issue-details/sentry-ai/#autofix) helps developers troubleshoot and resolve issues faster with AI-powered suggestions. It is currently [available in Beta](https://docs.sentry.io/product/issues/issue-details/sentry-ai/#autofix) for Sentry users on a paid plan or trial._

Over the last two weeks, we have rolled out a number of new features and enhancements to Autofix. The most notable changes include:

- **Autofix now leverages traces in its context**: thanks to the inclusion of [tracing](https://docs.sentry.io/concepts/key-terms/tracing/) data (spans and performance) in the context, Autofix has better outcomes when troubleshooting issues that impact distributed systems, spanning across service boundaries.
- **More programming languages supported**: with newly-added support for Bash, Dart, F#, PowerShell, Svelte, Swift, Vue, and Zig ([among many others](https://github.com/getsentry/seer/blob/8ffff31ffd55d4ef06adc97d0c578c622a8f63e6/src/seer/automation/codebase/utils.py#L11-L113)), you can now use Autofix on code written in almost every major–and not-so-major–programming language.
- **Root cause analysis is more thorough**: Autofix now performs a more comprehensive root cause analysis step, helping itself and human engineers identify problems.
- **Additional project configuration**: you can now indicate what repositories you would like to pass in as context, and customize repo-specific instructions for Autofix. These settings are accessible via the new gear button at the top of the Autofix flyout.
- **More feedback buttons**: you can now react with thumbs up/down on both the root cause and solution steps. This is incredibly helpful to our team as we evaluate Autofix’s performance and ship small improvements every day based on your feedback.

As we’ve announced earlier this month, we are also rolling out support for **running Autofix automatically on issues** in limited preview. With this new capability, Sentry will trigger Autofix on each issue that appears to be fixable automatically. Please send us a note at [autofix@sentry.io](mailto:autofix@sentry.io) to request access.

![Screenshot of the new UI options for configuring what repositories are passed to Autofix as context](https://cslswue7zohm4cat.public.blob.vercel-storage.com/F9MQQXc-autofix-20250331.webp)

Among the most relevant bugs we’ve fixed:

- We've improved the speed and quality of codebase search and code editor.
- Q&A prompts from Autofix should now be more targeted and specific.
- The classification model powering automation decisions has been updated: Autofix will be more careful and targeted when deciding whether to automatically run on a new issue.

Thanks to all the users that have provided feedback on Discord!

Follow our team to get updates and connect with us to share your experience on the [**Sentry Discord server**](https://discord.com/invite/sk5J7mCf), in the [**Autofix feature-feedback channel**](https://discord.com/channels/621778831602221064/1342572288410652694/1342572288410652694).
