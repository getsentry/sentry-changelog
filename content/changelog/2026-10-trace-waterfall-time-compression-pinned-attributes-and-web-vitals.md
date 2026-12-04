---
title: 'Trace Waterfall: Time Compression, Pinned Attributes, and Web Vitals'
slug: trace-waterfall-time-compression-pinned-attributes-and-web-vitals
id: nvo3qmbng7b24dexy78dc7hl
summary: The trace waterfall now includes time compression, pinned attributes, and clickable Web Vital pills to help you focus on the parts of a trace you want to investigate.
categories:
  - Tracing
published: true
date: '2026-10-21T13:38:37.791Z'
author: nicholas.deschenes@sentry.io
---

The trace waterfall now includes time compression, pinned attributes, and clickable Web Vital pills to help you focus on the parts of a trace you want to investigate.

### Shrink empty gaps with time compression

Long gaps between spans can make a trace hard to follow. Time compression shrinks those empty gaps in the waterfall, bringing spans closer together so you can see more of the trace at once and focus on where work is happening.

![Screenshot: Trace waterfall with time compression enabled](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Screenshot%202026-10-13%20at%2011.48.08-NDh4ceRhmmcuGPmfgfQ09wJGUyc3jK.png)

### Follow an attribute through a trace

Pin an attribute to see how its value changes over time in a trace. Pinned attributes keep those values visible as you explore the waterfall, making it easier to compare spans without opening each one individually.

![Screenshot: A pinned attribute and its values across the trace](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Screenshot%202026-10-13%20at%2011.50.17-hZyZrSoqKCHULHLSENx8nLH4EyICiJ.png)

To pin an attribute, you can select the pin action from the side panel attributes tree:

![Screenshot: A close-up showing how to pin an attribute](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Screenshot%202026-10-13%20at%2011.50.25-mb6atT0AHD2LbReEXyyshnSekDEnWO.png)

### Jump to a Web Vital

Click a Web Vital pill in the trace summary or on the waterfall to zoom into the point where that metric was recorded. This brings the surrounding spans into view so you can investigate what was happening at that moment.

![Trace waterfall zoomed into a Web Vital after clicking its pill](https://cslswue7zohm4cat.public.blob.vercel-storage.com/Trace%20Details%20-%202b83340242b94c62b62cd1e80d936b7d%20%E2%80%94%20demo%20%E2%80%94%20Sentry-5eQAh0MNVzjs6kRB5TUxsAxKlzvkS9.gif)

Learn more about the [Trace Waterfall](https://docs.sentry.io/concepts/key-terms/tracing/trace-view/), or use the [Sentry Agent Plugin](https://docs.sentry.io/ai/agent-plugin/) to set up tracing in your project.
