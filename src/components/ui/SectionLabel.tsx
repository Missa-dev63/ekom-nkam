import { cn } from "@/lib/cn";

export function SectionLabel({
  children,
  className,
  light = false,
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <p
      className={cn(
        "label-caps mb-4",
        light ? "text-moss" : "font-bold text-earth",
        className,
      )}
    >
      {children}
    </p>
  );
}
