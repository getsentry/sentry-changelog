---
title: Update to Default Event PII Fields for Data Scrubbing
slug: default-event-pii-fields-scrubbed
id: cma40qihg0001oxzjjansrbaz
summary: "We've updated Sentry Docs to better reflect the Event fields we apply data scrubbing by default when using our Require Using Default Scrubbers feature.\r\n"
categories:
  - REPLAY
  - SECURITY ADVISORY
published: true
date: '2025-04-30T14:24:55.628Z'
author: geoff.goldsmith@sentry.io
---

Today we've updated Sentry Docs to better reflect the [Event Fields](https://docs.sentry.io/security-legal-pii/scrubbing/server-side-scrubbing/event-pii-fields/) we apply data scrubbing to by default when using our Require Using Default Scrubbers feature. 

The following fields have been added:
- ```Event.logentry.params```

The following fields have been removed:
- ```Event.exceptions.value```
- ```Event.logentry.formatted```
-  ```Event.request.headers.user-agent```

If you were previously relying on any of these fields to be scrubbed by default, you can add an Advanced Data Scrubbing rule to at the organization or project-level. A simple rule for ```Event.logentry.formatted``` might look like this:
![logentry.formatted.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/5o77v90-logentry.formatted.png)

Organization-wide data scrubbing can be found on the [Settings] > [Security & Privacy page](https://sentry.io/orgredirect/organizations/:orgslug/settings/security-and-privacy/) including default and Advanced Data Scrubbing options. 

Learn More:
- Docs: [Server Side Data Scrubbing](https://docs.sentry.io/security-legal-pii/scrubbing/server-side-scrubbing/)
- Docs: [Advanced Data Scrubbing](https://docs.sentry.io/security-legal-pii/scrubbing/advanced-datascrubbing/)
