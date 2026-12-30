import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-text disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active",
        destructive:
          "bg-danger-text text-on-primary hover:bg-danger-hover active:bg-danger-hover",
        outline:
          "border border-border bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary active:bg-surface-active active:text-text-primary",
        secondary:
          "border border-border bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary active:bg-surface-active active:text-text-primary",
        tertiary:
          "border border-border bg-surface text-primary-text hover:bg-surface-hover active:bg-surface-active",
        ghost:
          "text-text-secondary hover:bg-surface-hover hover:text-text-primary active:bg-surface-active",
        link: "text-primary-text underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 rounded-md px-3.5 text-[14px] leading-none",
        sm: "h-7 rounded-sm px-2.5 text-[13px] leading-none",
        lg: "h-11 rounded-lg px-[18px] text-[15px] leading-none",
        icon: "h-9 w-9 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
