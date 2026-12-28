import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/cn";

const base =
  "group relative inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[3px] px-6 py-3 text-[0.8125rem] font-medium tracking-[0.06em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta disabled:opacity-50";

const variants = {
  primary: "bg-forest text-white hover:bg-terracotta",
  secondary: "bg-white text-ink hover:bg-[#dce9f2]",
  outline: "border border-forest text-forest bg-transparent hover:bg-forest hover:text-white",
  ghost: "bg-transparent px-0 py-2 text-inherit hover:text-terracotta",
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
    "group inline-flex min-h-[40px] items-center gap-2 border-b-[1.5px] pb-1 text-[0.875rem] font-medium tracking-[0.02em] transition-colors duration-200",
    light
      ? "border-moss/80 text-white hover:border-white hover:text-moss"
      : "border-terracotta/70 text-forest hover:border-forest hover:text-terracotta",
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
