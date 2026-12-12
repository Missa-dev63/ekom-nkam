import { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border border-ink/12 bg-sand/40 p-6", className)}>
      {children}
    </div>
  );
}
