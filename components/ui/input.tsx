import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-md border border-border bg-surface px-3 text-[16px] leading-[1.6] text-text-primary placeholder:text-text-muted file:border-0 file:bg-transparent file:text-[14px] file:font-medium file:text-text-primary focus-visible:border-primary-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-text disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger-text aria-invalid:focus-visible:ring-danger-text md:h-9 md:text-[15px]",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
