"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { NavItem } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { useLenisControl } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function MobileSection({
  item,
  onClose,
  defaultOpen,
}: {
  item: NavItem;
  onClose: () => void;
  defaultOpen: boolean;
}) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(defaultOpen);
  const children = item.children?.filter((child) => child.href !== item.href) ?? [];
  const hasChildren = children.length > 0;

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        onClick={onClose}
        className={cn(
          "block border-b border-cream/15 py-4 font-display text-2xl transition hover:text-moss",
          isActive(pathname, item.href) && "text-moss",
        )}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="border-b border-cream/15">
      <div className="flex items-center gap-2 py-3">
        <Link
          href={item.href}
          onClick={onClose}
          className={cn(
            "flex-1 font-display text-2xl transition hover:text-moss",
            isActive(pathname, item.href) && "text-moss",
          )}
        >
          {item.label}
        </Link>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center text-cream/85 transition hover:text-moss"
          aria-expanded={expanded}
          aria-label={expanded ? `Replier ${item.label}` : `Déplier ${item.label}`}
          onClick={() => setExpanded((value) => !value)}
        >
          <ChevronDown className={cn("h-5 w-5 transition-transform duration-200", expanded && "rotate-180")} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: easeOutExpo }}
            className="overflow-hidden pb-4"
          >
            {children.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={onClose}
                  className={cn(
                    "block py-2.5 pl-1 text-base text-cream/90 transition hover:text-moss",
                    isActive(pathname, child.href) && "font-semibold text-moss",
                  )}
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function FullscreenMenu({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}) {
  const pathname = usePathname();
  const { stop, start } = useLenisControl();

  useEffect(() => {
    if (open) {
      stop();
    } else {
      start();
    }
    return () => start();
  }, [open, stop, start]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-[60] flex h-[100dvh] flex-col bg-forest text-cream lg:hidden"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-between border-b border-cream/15 px-5 py-4">
            <div>
              <p className="label-caps text-moss">Menu</p>
              <p className="mt-1 text-sm text-cream/85">Choisissez une étape du voyage</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-cream transition hover:bg-cream/10"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col overflow-y-auto px-5 pt-2 pb-[max(2.5rem,env(safe-area-inset-bottom))]"
            aria-label="Menu mobile"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.35, ease: easeOutExpo }}
            >
              <Link
                href="/"
                onClick={onClose}
                className={cn(
                  "mb-1 block border-b border-cream/15 py-4 font-display text-2xl transition hover:text-moss",
                  pathname === "/" && "text-moss",
                )}
              >
                Accueil
              </Link>
            </motion.div>
            {items.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.04, duration: 0.35, ease: easeOutExpo }}
              >
                <MobileSection
                  item={item}
                  onClose={onClose}
                  defaultOpen={isActive(pathname, item.href) || Boolean(item.children?.some((c) => isActive(pathname, c.href)))}
                />
              </motion.div>
            ))}
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.35, ease: easeOutExpo }}
              onClick={onClose}
            >
              <ButtonLink href="/contact" className="w-full">
                Réserver une visite
              </ButtonLink>
            </motion.div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
