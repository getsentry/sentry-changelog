---
title: 'Python SDK 2.75.0: Bedrock Converse and ConverseStream tracing'
slug: python-sdk-2750-bedrock-tracing
id: obks0hw26s1nz7bwtajhh7lr
summary: The Python SDK now traces Bedrock Converse and ConverseStream calls.
categories:
  - AI
  - SDK
platform:
  - python
broadcastCategory: sdk_update
published: true
date: '2026-11-20'
author: alexander.webb@sentry.io
---

Version 2.75.0 of the Sentry Python SDK traces Amazon Bedrock Converse and ConverseStream calls made with `boto3`. Each call generates a `gen_ai.chat` span with the model, token usage, inputs and outputs.

See the [Bedrock integration docs](https://docs.sentry.io/platforms/python/agent-tracing/bedrock/) to get started.

The Boto3 integration is enabled automatically when `boto3` is installed. Tracing must be enabled to see Bedrock requests.
