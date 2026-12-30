import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm px-2 py-0.5 text-[13px] font-medium leading-[1.4] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-badge-1-bg text-badge-1-text",
        secondary: "bg-surface-sunken text-text-secondary",
        destructive: "bg-badge-2-bg text-badge-2-text",
        outline: "border border-border bg-surface text-text-secondary",
        success: "bg-badge-7-bg text-badge-7-text",
        warning: "bg-badge-4-bg text-badge-4-text",
        info: "bg-badge-5-bg text-badge-5-text",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
