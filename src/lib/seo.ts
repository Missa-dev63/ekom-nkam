import type { Metadata } from "next";
import { getSiteConfig, getSiteUrl } from "./site";

export function createMetadata({
  title,
  description,
  path = "/",
  image = "/images/og-default.jpg",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const site = getSiteConfig();
  const url = `${getSiteUrl()}${path}`;
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;

  return {
    metadataBase: new URL(getSiteUrl()),
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: site.locale,
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
