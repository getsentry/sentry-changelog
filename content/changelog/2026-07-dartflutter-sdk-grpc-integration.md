---
title: 'Dart/Flutter SDK: gRPC Integration'
slug: dartflutter-sdk-grpc-integration
id: hc7jr5qb9z6fp36mj05at90x
summary: "The new `sentry_grpc` package instruments outgoing gRPC calls in Dart and Flutter apps with tracing, breadcrumbs, and distributed tracing headers, and can capture failed calls as errors.\r\n"
categories:
  - MOBILE
platform:
  - dart
  - flutter
broadcastCategory: feature
published: true
date: '2026-07-15T17:15:48.931Z'
author: giancarlo.buenaflor@sentry.io
---

The Dart SDK supports gRPC since version **9.23.0** through the new ```sentry_grpc``` package. If your Dart or Flutter app talks to backend services over gRPC, you can use it to trace those calls, record breadcrumbs, propagate traces to your backend, and capture failed calls as errors.

## How to use it

Add ```sentry_grpc``` to your dependencies and pass the interceptor to your gRPC client:

```Dart
import 'package:grpc/grpc.dart';
import 'package:sentry_grpc/sentry_grpc.dart';

final channel = ClientChannel(
  'api.example.com',
   options: const ChannelOptions(credentials: ChannelCredentials.secure()),
);

final client = MyServiceClient(
  channel,
  interceptors: [SentryGrpcInterceptor()],
);
```

All calls through this client are then instrumented automatically.

See the gRPC integration docs for [Dart](https://docs.sentry.io/platforms/dart/integrations/grpc/) or [Flutter](https://docs.sentry.io/platforms/dart/guides/flutter/integrations/grpc/) for configuration details.
