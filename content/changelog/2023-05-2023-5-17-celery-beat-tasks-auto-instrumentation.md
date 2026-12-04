---
title: Celery Beat tasks auto-instrumentation
slug: 2023-5-17-celery-beat-tasks-auto-instrumentation
id: clsa4poz8006y1tnvf2pb3uyq
summary: 'If you want to use Sentry Crons to monitor all your Celery Beat scheduled tasks, you can do so now by the flip of a switch: Now the Sentry Python SDK will...'
categories:
  - BETA
  - CRONS
  - SDKS
published: true
date: '2023-05-17T14:21:38.000Z'
---

If you want to use [Sentry Crons](https://blog.sentry.io/cron-job-monitoring-beta-because-scheduled-jobs-fail-too/) to monitor all your Celery Beat scheduled tasks, you can do so now by the flip of a switch:

```python
import sentry_sdk
from sentry_sdk.integrations.celery import CeleryIntegration

sentry_sdk.init(
    dsn="...",
    integrations=[
        CeleryIntegration(monitor_beat_tasks=True) # 👈 set this switch to True!
    ]
)
```

Now the Sentry Python SDK will discover and monitor all your Celery Beat scheduled tasks. You know now when your scheduled tasks are failing, taking too long or are not running at the expected time. See the [documentation](https://docs.sentry.io/platforms/python/guides/celery/crons/#celery-beat-auto-discovery) to learn more.
