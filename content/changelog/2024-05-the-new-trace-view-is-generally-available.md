---
title: The New Trace View is Generally Available
slug: the-new-trace-view-is-generally-available
id: clvnysygq0001nglmuap7293f
summary: 'The trace view now allows more efficient debugging of performance problems by displaying events as a part of the trace they belong to, at all times. '
categories:
  - PERFORMANCE
published: true
date: '2024-05-02T17:30:14.768Z'
author: abdullah.khan@sentry.io
---

The Trace View is used to debug performance problems and understand how multiple services in your application interact when supporting operations like page loads. The new Trace View replaces the Event Details page. But don't panic. You can still see all your transactions and any associated issues, spans, and profiles within the context of the trace.

We also introduced:
- The ability to zoom into bars in the waterfall view to better understand gaps in the data and preserve the event level perspective that the Event Detail page provided. 
- Trace level information including associated issues, web vitals  and profiles.
- A trace level search bar that lets you highlight transactions and spans by their properties and easily navigate through the results. 

**How can you get to the new trace view?**

Click on any trace ID or transaction event ID in Sentry to make your way to the trace view.

![Screenshot 2024-05-01 at 11.20.35 AM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/6P-UG0s-Screenshot%202024-05-01%20at%2011.20.35%20AM.png)

For more information, [see our documentation](https://docs.sentry.io/product/sentry-basics/concepts/tracing/trace-view/).
