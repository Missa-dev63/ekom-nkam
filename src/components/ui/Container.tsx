import { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[clamp(1.25rem,4vw,5rem)]",
        wide ? "max-w-[1440px]" : "max-w-6xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
