import { CircleAlert } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

/** Props for `ErrorMessage`. */
interface ErrorMessageProps {
  /** The error to show. Its `message` is displayed to the user. */
  error: unknown;
}

/**
 * Error box shown when something goes wrong, e.g. when data or venue can't be fetched.
 */
export default function ErrorMessage({ error }: ErrorMessageProps) {
  const message =
    error instanceof Error
      ? error.message
      : 'Something went wrong. Please try again.';

  return (
    <div className="grid w-full mx-auto my-10 max-w-md items-start gap-4">
      <Alert variant="destructive">
        <CircleAlert aria-hidden="true" />
        <AlertTitle>Something went wrong</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    </div>
  );
}
