"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import navigation from "../../../content/navigation.json";
import type { NavItem } from "@/types";
import { Container } from "@/components/ui/Container";
import { FullscreenMenu } from "./FullscreenMenu";
import { translateLabel, useLanguage } from "@/components/providers/LanguageContext";
import { useToast } from "@/components/providers/ToastContext";
import { useBookingSheet } from "@/components/providers/BookingSheetContext";
import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";

const nav = navigation.main as NavItem[];
const LIGHT_HERO_ROUTES = new Set<string>([]);

function isActive(pathname: string, href: string, children?: NavItem[]) {
  if (href === "/") return pathname === "/";
  if (pathname === href || pathname.startsWith(`${href}/`)) return true;
  return children?.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`)) ?? false;
}

function NavDropdown({ item, solid }: { item: NavItem; solid: boolean }) {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const displayLabel = translateLabel(item.label, locale);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [pinnedByClick, setPinnedByClick] = useState(false);
  const open = openPath === pathname;
  const ref = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const menuId = useId();
  const active = isActive(pathname, item.href, item.children);
  const hasChildren = Boolean(item.children?.length);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        setOpenPath(null);
        setPinnedByClick(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        setPinnedByClick(false);
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const triggerClass = cn(
    "relative inline-flex items-center gap-1 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.2em] transition-opacity duration-200",
    solid ? "text-ink/80 hover:text-ink" : "text-cream/85 hover:text-cream",
    active && (solid ? "text-ink" : "text-cream"),
  );

  if (!hasChildren) {
    return (
      <Link href={item.href} className={triggerClass}>
        {displayLabel}
      </Link>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        clearCloseTimer();
        setOpenPath(pathname);
      }}
      onMouseLeave={() => {
        if (pinnedByClick) return;
        clearCloseTimer();
        closeTimerRef.current = window.setTimeout(() => setOpenPath(null), 120);
      }}
    >
      <button
        type="button"
        className={triggerClass}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => {
          clearCloseTimer();
          if (open && pinnedByClick) {
            setOpenPath(null);
            setPinnedByClick(false);
          } else {
            setOpenPath(pathname);
            setPinnedByClick(true);
          }
        }}
      >
        {displayLabel}
        <ChevronDown
          className={cn("h-3 w-3 opacity-60 transition-transform duration-200", open && "rotate-180")}
          aria-hidden
        />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            role="menu"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: easeOutExpo }}
            className="absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-4"
          >
            <div className="border border-ink/10 bg-cream py-2 text-ink shadow-xl shadow-ink/5">
              <Link
                href={item.href}
                role="menuitem"
                className={cn(
                  "block px-5 py-2.5 text-sm transition hover:bg-sand/70 hover:text-terracotta",
                  pathname === item.href && "text-terracotta",
                )}
                onClick={() => {
                  setOpenPath(null);
                  setPinnedByClick(false);
                }}
              >
                {item.label}
              </Link>
              <div className="mx-5 my-1 border-t border-ink/10" />
              {item.children?.map((child) => {
                if (child.href === item.href) return null;
                return (
                  <Link
                    key={child.href}
                    href={child.href}
                    role="menuitem"
                    className={cn(
                      "block px-5 py-2.5 text-sm text-muted transition hover:bg-sand/70 hover:text-ink",
                      pathname === child.href && "font-medium text-ink",
                    )}
                    onClick={() => {
                      setOpenPath(null);
                      setPinnedByClick(false);
                    }}
                  >
                    {child.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const { showToast } = useToast();
  const { openBooking } = useBookingSheet();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const open = menuOpenPath === pathname;
  const setOpen = (next: boolean) => setMenuOpenPath(next ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  const solid = scrolled || pathname !== "/" || LIGHT_HERO_ROUTES.has(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid
            ? "h-16 border-b border-ink/8 bg-white/85 text-ink shadow-[0_1px_12px_rgba(24,34,44,0.05)] backdrop-blur-xl"
            : "h-16 bg-gradient-to-b from-ink/55 via-ink/20 to-transparent text-white lg:h-20",
        )}
      >
        <Container wide className="flex h-full items-center justify-between gap-3">
          <Link
            href="/"
            className={cn(
              "font-display text-xl font-medium tracking-[0.08em] uppercase transition-colors",
              solid ? "text-ink" : "text-white",
            )}
          >
            Ekom-Nkam
          </Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
            {nav.map((item) => (
              <NavDropdown key={item.href} item={item} solid={solid} />
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Langue"
              className={cn(
                "relative inline-flex items-center rounded-full p-0.5 text-[0.6875rem] font-semibold",
                solid ? "bg-sand" : "bg-white/15 backdrop-blur-md",
              )}
            >
              {(["fr", "en"] as const).map((lang) => {
                const active = locale === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      if (locale !== lang) {
                        setLocale(lang);
                        showToast(lang === "en" ? "Language: English" : "Langue : Français");
                      }
                    }}
                    className={cn(
                      "relative z-10 rounded-full px-2.5 py-1 uppercase transition-colors",
                      active
                        ? "text-ink"
                        : solid
                          ? "text-muted hover:text-ink"
                          : "text-white/80 hover:text-white",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="header-lang-pill"
                        transition={{ type: "spring", stiffness: 500, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white shadow-xs"
                      />
                    ) : null}
                    {lang}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => openBooking()}
              className={cn(
                "inline-flex min-h-[38px] items-center justify-center rounded-full px-4 py-2 text-xs font-semibold tracking-tight transition-all duration-200 active:scale-95 sm:px-5",
                solid
                  ? "bg-forest text-white shadow-[0_4px_14px_rgba(255,56,92,0.28)] hover:bg-terracotta"
                  : "bg-white/95 text-ink shadow-md hover:bg-white",
              )}
            >
              {translateLabel("Réserver", locale)}
            </button>
            <button
              type="button"
              className={cn(
                "-mr-1 inline-flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden",
                solid
                  ? "bg-sand text-ink hover:bg-moss/60"
                  : "bg-white/15 text-white backdrop-blur-md hover:bg-white/25",
              )}
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>
      <FullscreenMenu open={open} onClose={() => setOpen(false)} items={nav} />
    </>
  );
}
