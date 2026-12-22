import * as Sentry from "@sentry/nextjs";
import { dataCollection } from "../sentry.data-collection";

// Wallet extensions reject with plain JSON-RPC error objects. These have no stack,
// so thirdPartyErrorFilterIntegration cannot drop them. The JSON-RPC spec reserves
// the codes from -32768 to -32000.
function isJsonRpcError(error: unknown) {
  const code = (error as { code?: unknown } | null | undefined)?.code;
  return typeof code === "number" && code >= -32768 && code <= -32000;
}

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
  beforeSend: (event, hint) =>
    isJsonRpcError(hint.originalException) ? null : event,
  spotlight: process.env.NODE_ENV === "development",
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
