"use client"; // Error components must be Client Components

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import { MessagePage } from "@/client/components/messagePage";
import { Button } from "@/client/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <MessagePage
      // Attempt to recover by re-rendering the segment.
      action={<Button onClick={() => reset()}>Try again</Button>}
      title="Something went wrong"
    >
      <span aria-hidden="true">ಠ_ಠ</span> This page failed to load. We’ve been
      told about it.
    </MessagePage>
  );
}
