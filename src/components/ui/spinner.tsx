import { cn } from 'cn';
import type { ComponentProps } from 'react';
import { LoaderCircle } from 'lucide-react';

function Spinner({ className, ...props }: ComponentProps<'svg'>) {
  return (
    <LoaderCircle
      strokeWidth={2}
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn('size-4 animate-spin', className)}
      {...props}
    />
  );
}

export { Spinner };
