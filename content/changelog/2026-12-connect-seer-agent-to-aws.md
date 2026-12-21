---
title: Connect Seer Agent to AWS
slug: connect-seer-agent-to-aws
summary: You can now connect Seer Agent to your AWS account, so Seer can use your CloudWatch metrics and logs, X-Ray traces, and EC2 and ECS resource info alongside your Sentry data.
categories:
  - AI
broadcastCategory: feature
date: 2026-12-21
author: dhrumil.parekh@sentry.io
---

Seer Agent can now pull in context from [Amazon Web Services](https://docs.sentry.io/integrations/debugging/aws-seer/). Set it up through the [Seer Connectors](https://sentry.io/orgredirect/organizations/:orgslug/settings/seer/connectors) page, and use it alongside your Sentry data to diagnose issues. AWS for Seer is in beta.

With AWS connected, Seer can read Amazon CloudWatch metrics, alarms, and logs, AWS X-Ray traces, and Amazon EC2 and Amazon ECS resource information, for example to check CPU utilization on the instances behind a service or search a log group for errors around the time an issue started.

![Seer Agent checking CloudWatch alarms, ECS services, and log groups in an AWS account](/img/changelog/2026-12-seer-agent-aws.png)

Setup creates a read-only IAM role in your AWS account through a CloudFormation stack, so you don't create or share access keys. The connection is shared across your Sentry organization, so individual users don't need their own AWS access.
