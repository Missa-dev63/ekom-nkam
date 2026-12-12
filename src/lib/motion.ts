export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeOutQuart = [0.25, 1, 0.5, 1] as const;
export const easeInOutCubic = [0.65, 0, 0.35, 1] as const;

export const duration = {
  fast: 0.45,
  base: 0.75,
  slow: 1.05,
  curtain: 1.15,
} as const;

export type RevealVariant = "fade-up" | "fade" | "slide-left" | "slide-right" | "scale" | "clip";

export const revealVariants: Record<
  RevealVariant,
  { hidden: Record<string, number | string>; show: Record<string, number | string> }
> = {
  "fade-up": {
    hidden: { opacity: 0, y: 36 },
    show: { opacity: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  },
  "slide-left": {
    hidden: { opacity: 0, x: -48 },
    show: { opacity: 1, x: 0 },
  },
  "slide-right": {
    hidden: { opacity: 0, x: 48 },
    show: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    show: { opacity: 1, scale: 1 },
  },
  clip: {
    hidden: { clipPath: "inset(12% 12% 12% 12%)", opacity: 0.35, scale: 1.06 },
    show: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 },
  },
};

export const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

export const heroItem = {
  hidden: { opacity: 0, y: 42, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: duration.base, ease: easeOutExpo },
  },
};

export const wordItem = {
  hidden: { y: "110%", rotate: 4, opacity: 0 },
  show: {
    y: "0%",
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};
