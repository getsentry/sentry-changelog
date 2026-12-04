---
title: Shake to Report User Feedback on Mobile
slug: shake-to-report-user-feedback-on-mobile
id: cmnzywph500049rg3ps7opyil
summary: Mobile SDKs now support a shake gesture to open the User Feedback form. When enabled, shaking the device triggers the feedback form using the platform's built-in accelerometer without additional permissions being required.
published: true
date: '2026-04-16T10:41:41.399Z'
author: antonis.lilis@sentry.io
---

Mobile SDKs now support a shake gesture to open the User Feedback form. When enabled, shaking the device triggers the feedback form using the platform's built-in accelerometer without additional permissions being required.

Users often encounter bugs in the moment but have no easy way to report them. Shake-to-report gives them an always-available gesture to submit feedback without needing a visible UI element.

## Setup

### Android

You can enable shake-to-report at initialization. This uses the device's accelerometer and does not require any additional permissions.

```java
SentryAndroid.init(context, options -> {
  options.getFeedbackOptions().setUseShakeGesture(true);
});
```

Available in [Android SDK 8.36.0](https://github.com/getsentry/sentry-java/releases/tag/8.36.0) ([documentation](https://docs.sentry.io/platforms/android/user-feedback/#shake-to-report))

### iOS

The feature is only supported on iOS and can be enabled like below:

```swift
SentrySDK.start { options in
  options.configureUserFeedback { config in
    config.useShakeGesture = true
  }
}
```

Available in [iOS SDK 9.7.0](https://github.com/getsentry/sentry-cocoa/releases/tag/9.7.0) ([documentation](https://docs.sentry.io/platforms/apple/user-feedback/#shake-to-report))

 
### React Native 

You can enable shake-to-report declaratively via the `feedbackIntegration` option:

```js
Sentry.feedbackIntegration({
  enableShakeToReport: true,
});
```

Or control it programmatically:

```js
Sentry.enableFeedbackOnShake();
Sentry.disableFeedbackOnShake(); 
```
 
Available in [React Native SDK 8.5.0](https://github.com/getsentry/sentry-react-native/releases/tag/8.5.0) ([documentation](https://docs.sentry.io/platforms/react-native/user-feedback/#shake-to-report))

The feature is [soon coming to Flutter](https://github.com/getsentry/sentry-dart/issues/3605) too.
