"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BedDouble, CalendarCheck, Compass, Home, Waves } from "lucide-react";
import { translateLabel, useLanguage } from "@/components/providers/LanguageContext";
import { useBookingSheet } from "@/components/providers/BookingSheetContext";
import { cn } from "@/lib/cn";

const ITEMS = [
  { label: "Accueil", href: "/", icon: Home },
  { label: "Chutes", href: "/chutes-de-tarzan", icon: Waves },
  { label: "Activités", href: "/experiences", icon: Compass },
  { label: "Dormir", href: "/ou-dormir", icon: BedDouble },
  { label: "Réserver", href: "/contact", icon: CalendarCheck, highlight: true },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { openBooking } = useBookingSheet();

  return (
    <nav
      aria-label="Navigation rapide mobile"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 lg:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-1 rounded-2xl border border-ink/10 bg-white/90 px-2 py-1.5 shadow-[0_10px_32px_rgba(24,34,44,0.14)] backdrop-blur-xl">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          const itemClass = cn(
            "flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1.5 text-[0.65rem] font-semibold tracking-tight transition-all duration-200 active:scale-95",
            item.highlight
              ? active
                ? "bg-terracotta text-white shadow-sm"
                : "bg-forest text-white shadow-[0_4px_12px_rgba(255,56,92,0.3)]"
              : active
                ? "bg-sand text-forest"
                : "text-muted hover:text-ink",
          );

          if (item.highlight) {
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => openBooking()}
                className={itemClass}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden />
                <span className="truncate">{translateLabel(item.label, locale)}</span>
              </button>
            );
          }

          return (
            <Link key={item.href} href={item.href} className={itemClass}>
              <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.2 : 1.8} aria-hidden />
              <span className="truncate">{translateLabel(item.label, locale)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
