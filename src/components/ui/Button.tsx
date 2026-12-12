import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/cn";

const base =
  "group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 text-[0.6875rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-terracotta disabled:opacity-50";

const variants = {
  primary: "bg-forest text-cream hover:bg-terracotta",
  secondary:
    "border border-cream/60 bg-transparent text-cream hover:border-cream hover:bg-cream hover:text-ink",
  outline: "border border-forest/40 text-forest hover:border-forest hover:bg-forest hover:text-cream",
  ghost: "bg-transparent px-0 py-2 text-inherit",
} as const;

type Variant = keyof typeof variants;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  arrow?: boolean;
}) {
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      ) : null}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
  arrow = false,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  arrow?: boolean;
}) {
  return (
    <button type={type} disabled={disabled} className={cn(base, variants[variant], className)}>
      <span>{children}</span>
      {arrow ? (
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      ) : null}
    </button>
  );
}

export function TextLink({
  href,
  children,
  className,
  external = false,
  light = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  light?: boolean;
}) {
  const classes = cn(
    "group relative inline-flex items-center gap-2.5 text-[0.6875rem] font-medium uppercase tracking-[0.2em]",
    light ? "text-cream" : "text-ink",
    className,
  );
  const inner = (
    <>
      <span className="relative pb-1">
        {children}
        <span
          className={cn(
            "absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 transition-transform duration-300 group-hover:scale-x-50",
            light ? "bg-cream/50" : "bg-ink/35",
          )}
        />
      </span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
