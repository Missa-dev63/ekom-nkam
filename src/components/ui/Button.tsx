import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/cn";

const base =
  "group relative inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold tracking-wide shadow-sm transition-all duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-50";

const variants = {
  primary: "bg-forest text-white hover:bg-earth hover:shadow-md",
  secondary:
    "border border-white/80 bg-white text-ink hover:bg-sand hover:border-white hover:shadow-md",
  outline:
    "border-2 border-forest bg-white/90 text-forest hover:bg-forest hover:text-white hover:shadow-md",
  ghost: "bg-transparent px-2 py-2 shadow-none text-inherit hover:text-forest",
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
    "group relative inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-[0.98] sm:text-sm",
    light
      ? "border-white/50 bg-white/15 text-white backdrop-blur-xs hover:bg-white hover:text-ink"
      : "border-forest/30 bg-forest/10 text-forest hover:border-forest hover:bg-forest hover:text-white",
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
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
