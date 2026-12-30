import * as React from "react";

import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[88px] w-full rounded-md border border-border bg-surface px-3 py-2 text-[16px] leading-[1.6] text-text-primary placeholder:text-text-muted focus-visible:border-primary-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-text disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger-text aria-invalid:focus-visible:ring-danger-text md:text-[15px]",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
