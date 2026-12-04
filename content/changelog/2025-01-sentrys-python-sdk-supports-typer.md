---
title: Sentry's Python SDK Supports Typer
slug: sentrys-python-sdk-supports-typer
id: cm5z7ecxp00026589ds2m1rss
summary: Typer is a library for building user friendly CLI applications in Python. Now, with the 2.20.0 release of Sentry's Python SDK there is an official integration to support error tracking.
image: https://cslswue7zohm4cat.public.blob.vercel-storage.com/NoUNS4M-0824_DTSD-961-tracing-crime-board-hero.jpg
published: true
date: '2025-01-16T11:08:29.824Z'
author: steven.eubank@sentry.io
---

[Typer](https://typer.tiangolo.com/)  is a library for building user friendly CLI applications in Python. Now, with the [2.20.0 release](https://github.com/getsentry/sentry-python/releases/tag/2.20.0) of Sentry's Python SDK there is an official integration to support error tracking in your CLI tools built with Typer.

Try it out yourself, check out our docs [here](https://docs.sentry.io/platforms/python/integrations/typer/), install, configure, and verify.
```
pip install --upgrade "sentry-sdk" typer
```

```
import sentry_sdk
from sentry_sdk.integrations.typer import TyperIntegration

sentry_sdk.init(
    dsn=SENTRY_DSN,
    integrations=[TyperIntegration()],
)

```
