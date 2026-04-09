import * as Sentry from "@sentry/nextjs";

export function captureHandledError(error: unknown, context?: Record<string, string>) {
  Sentry.captureException(error, {
    tags: context,
  });
}
