import * as Sentry from "@sentry/nextjs";
import { dataCollection } from "../sentry.data-collection";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV,
  tracesSampleRate: 1,
  dataCollection,
  replaysOnErrorSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  integrations: [
    Sentry.replayIntegration(),
    Sentry.thirdPartyErrorFilterIntegration({
      filterKeys: ["sentry-changelog"],
      behaviour: "drop-error-if-exclusively-contains-third-party-frames",
    }),
    Sentry.experimentalReportSdkConfigIntegration(),
  ],
  spotlight: process.env.NODE_ENV === "development",
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
