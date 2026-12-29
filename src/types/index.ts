export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  locale: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapsEmbedUrl: string;
  mapsLink: string;
  social: { facebook: string; instagram: string };
  mintoulUrl: string;
};

export type Experience = {
  slug: string;
  title: string;
  summary: string;
  duration: string;
  difficulty: string;
  priceFrom: string;
  image: string;
  includes: string[];
  excludes: string[];
  body: string;
};

export type Stay = {
  slug: string;
  name: string;
  zone: string;
  distanceNote: string;
  priceFrom: string;
  services: string[];
  phone: string;
  whatsapp: string;
  status: "verified" | "pending";
  image: string;
  description: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  category: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type MarkdownDoc = {
  slug: string;
  title: string;
  description: string;
  date?: string;
  image?: string;
  gallery?: { src: string; alt: string }[];
  content: string;
};

export type Lieu = {
  slug: string;
  title: string;
  summary: string;
  zone: string;
  image: string;
  href: string;
  status: "verified" | "pending";
};

export type GastroItem = {
  slug: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  status: "verified" | "pending";
};

export type Restaurant = {
  slug: string;
  name: string;
  zone: string;
  specialty: string;
  note: string;
  phone: string;
  whatsapp: string;
  status: "verified" | "pending";
  image: string;
};
