---
title: Seer, Sentry’s AI Debugger, is Generally Available
slug: seer-sentrys-ai-debugger-is-generally-available
summary: Seer helps you troubleshoot (with 94.5% accuracy) and fix errors and performance issues in your apps using all of the context available to Sentry
categories:
  - AI/ML
  - AUTOFIX
  - Seer
date: '2025-06-17T15:57:33.082Z'
updated: 2027-01-01
author: alessandro.segala@sentry.io
---

**Update (January 1, 2027):** Seer moved to usage-based credit on December 8, 2026. The $20 per month price and 14-day trial below no longer apply. See [Seer pricing](https://docs.sentry.io/pricing/#seer-pricing).

---

Seer, Sentry’s AI Debugger, [is now generally available](https://blog.sentry.io/seer-sentrys-ai-debugger-is-generally-available/) to all Sentry users on a paid plan.

Since beta, Seer (previously known as _Autofix_) has helped fix 38,000+ issues, identified root causes with 94.5% accuracy and saved development teams over 2 years in aggregate.

Seer uses everything Sentry knows about an issue: stack traces, environment details (browser, OS, etc.), spans, commits, logs (currently in beta), and profiling data.

Unlike simply copying and pasting this context, Seer accesses it agentically, treating Sentry’s insights as dynamic resources, just like code search. With this rich context, Seer can:

- Identify root causes
- Suggest fixes
- Open pull requests automatically

Seer is built for a range of scenarios: from quick batch fixes to deep debugging of complex, distributed systems.

### Fix issues, automatically

For each new issue, Seer assigns an "actionability score," helping you prioritize which problems are most likely fixable by a code change.

You can also [configure Seer](https://docs.sentry.io/product/ai-in-sentry/seer/#automation) to perform root cause analysis, suggest a fix, and even open a pull request, automatically for each project, based on their actionability score.

In each project’s setting, you can turn on automatic issue scans, configure the minimum actionability score for automated issue fixes, and how far Seer should go when working autonomously: from just finding the root cause, to opening pull requests.

### Seer respects your privacy

Seer doesn’t use your data to train generative AI models without your explicit consent (off by default). All inputs and responses stay private, visible only to you and other authorized users in your Sentry organization. See the docs for more information about [Seer’s privacy and security](https://docs.sentry.io/product/ai-in-sentry/ai-privacy-and-security/).

[![Watch Seer's intro video on YouTube](https://cslswue7zohm4cat.public.blob.vercel-storage.com/NiggOBE-Adjustred%20Ratio_Seer%20Illustration.webp)](https://www.youtube.com/watch?v=2RVRY0E2icM)

### Try Seer

Seer is available on any paid Sentry plan and works with all languages and frameworks supported by Sentry. Try it free for 14 days: just, head to any issue detail page and click "Find Root Cause" where you will be prompted to start your trial.

After the trial, Seer can be added to your Sentry subscription for $20/month, which includes $25/month in credits for Seer services.

### Resources

- [Read the blog](https://blog.sentry.io/seer-sentrys-ai-debugger-is-generally-available/)
- [Docs for Seer](https://docs.sentry.io/product/ai-in-sentry/seer/)
- [Seer pricing docs](https://docs.sentry.io/pricing/#seer-pricing)
