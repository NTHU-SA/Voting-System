import { cn } from "@/lib/utils";

interface LoaderProps extends React.OutputHTMLAttributes<HTMLOutputElement> {
  size?: "sm" | "md" | "lg";
}

export function Loader({
  className,
  size = "md",
  ...props
}: Readonly<LoaderProps>) {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-2",
    lg: "h-10 w-10 border-2",
  };

  return (
    <output
      className={cn(
        "inline-block animate-spin rounded-full border-solid border-primary-text border-r-transparent align-[-0.125em] motion-reduce:animate-none",
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      <span className="sr-only">載入中...</span>
    </output>
  );
}

interface LoadingProps {
  text?: string;
}

export function Loading({ text = "載入中..." }: Readonly<LoadingProps>) {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <Loader size="lg" />
      {text && <p className="mt-4 text-[14px] text-text-tertiary">{text}</p>}
    </div>
  );
}
