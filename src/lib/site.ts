import site from "../../content/site.json";
import type { SiteConfig } from "@/types";

export function getSiteConfig(): SiteConfig {
  return {
    ...site,
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || site.whatsapp,
  };
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://127.0.0.1:3000";
}
