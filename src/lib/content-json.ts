import navigation from "../../content/navigation.json";
import home from "../../content/home.json";
import experiences from "../../content/experiences.json";
import hebergements from "../../content/hebergements.json";
import galerie from "../../content/galerie.json";
import faq from "../../content/faq.json";
import lieux from "../../content/lieux.json";
import gastronomie from "../../content/gastronomie.json";
import restaurants from "../../content/restaurants.json";
import type {
  Experience,
  FaqItem,
  GalleryItem,
  GastroItem,
  Lieu,
  NavItem,
  Restaurant,
  Stay,
} from "@/types";

/** JSON-only helpers — safe to import from Client Components. */

export function getNavigation() {
  return navigation as { main: NavItem[]; footer: NavItem[] };
}

export function getHomeContent() {
  return home;
}

export function getExperiences(): Experience[] {
  return experiences as Experience[];
}

export function getExperience(slug: string) {
  return getExperiences().find((item) => item.slug === slug);
}

export function getStays(): Stay[] {
  return hebergements as Stay[];
}

export function getGallery(): GalleryItem[] {
  return galerie as GalleryItem[];
}

export function getFaq(): FaqItem[] {
  return faq as FaqItem[];
}

export function getLieux(): Lieu[] {
  return lieux as Lieu[];
}

export function getGastronomie(): GastroItem[] {
  return gastronomie as GastroItem[];
}

export function getRestaurants(): Restaurant[] {
  return restaurants as Restaurant[];
}
