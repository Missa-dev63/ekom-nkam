import type { MetadataRoute } from "next";
import { getArticles, getExperiences } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const staticRoutes = [
    "",
    "/decouvrir",
    "/decouvrir/histoire",
    "/decouvrir/peuples-et-culture",
    "/decouvrir/nature",
    "/a-voir",
    "/chutes-de-tarzan",
    "/gastronomie",
    "/restaurants",
    "/experiences",
    "/ou-dormir",
    "/galerie",
    "/informations-pratiques",
    "/faq",
    "/actualites",
    "/contact",
    "/devenir-partenaire",
    "/devenir-guide",
    "/mentions-legales",
    "/confidentialite",
    "/conditions",
  ];

  const experiences = getExperiences().map((item) => ({
    url: `${base}/experiences/${item.slug}`,
    lastModified: new Date(),
  }));

  const articles = getArticles().map((item) => ({
    url: `${base}/actualites/${item.slug}`,
    lastModified: item.date ? new Date(item.date) : new Date(),
  }));

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
    })),
    ...experiences,
    ...articles,
  ];
}
