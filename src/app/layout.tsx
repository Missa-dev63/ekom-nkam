import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { LanguageProvider } from "@/components/providers/LanguageContext";
import { ToastProvider } from "@/components/providers/ToastContext";
import { BookingSheetProvider } from "@/components/providers/BookingSheetContext";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { createMetadata } from "@/lib/seo";
import { getSiteConfig } from "@/lib/site";
import "./globals.css";

const site = getSiteConfig();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = createMetadata({
  title: `${site.name} : les chutes de Tarzan, l’âme du Moungo`,
  description:
    "Destination Ekom-Nkam (Baré-Bakem, Moungo) : histoire, culture Mbô, danses, gastronomie, restaurants, lieux à voir et chutes de Tarzan.",
  path: "/",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <LanguageProvider>
          <ToastProvider>
            <BookingSheetProvider>
              <SmoothScroll>
                <a
                  href="#contenu-principal"
                  className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-terracotta focus:px-4 focus:py-2 focus:text-white"
                >
                  Aller au contenu
                </a>
                <Header />
                <main id="contenu-principal" className="flex-1">
                  {children}
                </main>
                <Footer />
                <WhatsAppButton />
                <MobileBottomNav />
              </SmoothScroll>
            </BookingSheetProvider>
          </ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
