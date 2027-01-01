---
title: Accessibility Insights in Session Replay - Alpha Release
slug: 2023-12-7-accessibility-insights-in-session-replay-alpha-release
summary: Uncover accessibility issues in your application with Session Replay . Accessibility is the practice of making your websites usable by as many people as...
date: '2023-12-07T00:42:47.000Z'
updated: 2026-12-31
---

**Update (December 31, 2026):** Sentry removed the Accessibility tab from Session Replay in October 2024. The checks described below are no longer available in Replay.

---

Uncover [accessibility](https://developer.mozilla.org/en-US/docs/Learn/Accessibility/What_is_accessibility) issues in your application with [**Session Replay**](https://docs.sentry.io/product/session-replay/)**.** Accessibility is the practice of making your websites usable by as many people as possible—tremendously improving the user experience for individuals with disabilities, on mobile devices, or even on slow network connections.\
\
You can run accessibility checks (powered by [axe-core](https://github.com/dequelabs/axe-core)) for pages or page states you're interested in to ensure that your pages follow common accessibility standards and are [Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/) (WCAG) compliant.

Here’s how it works:

1. Open the "Accessibility" tab on [any recorded replay](https://sentry.io/orgredirect/organizations/:orgslug/replays/)

2. Pause the replay at any timestamp (when a specific page is in view, or after an interesting interaction)

3. Click the button "Run validation for `<timestamp>`"

![](https://cslswue7zohm4cat.public.blob.vercel-storage.com/accessibility-insights-in-session-replay-alpha-release-1.jpg)

A prerequisite to using this feature is you need [**Session Replay**](https://docs.sentry.io/product/session-replay/getting-started/) installed on your application.\
\
Please share any feedback you have in our [GitHub discussion](https://github.com/getsentry/sentry/discussions/58423). 🎉
