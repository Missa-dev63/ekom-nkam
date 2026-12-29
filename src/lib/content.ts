import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { MarkdownDoc } from "@/types";

export {
  getNavigation,
  getHomeContent,
  getExperiences,
  getExperience,
  getStays,
  getGallery,
  getFaq,
  getLieux,
  getGastronomie,
  getRestaurants,
} from "./content-json";

const contentRoot = path.join(process.cwd(), "content");

function readMarkdownFile(relativePath: string, slug: string): MarkdownDoc {
  const fullPath = path.join(contentRoot, relativePath);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title || slug),
    description: String(data.description || ""),
    date: data.date ? String(data.date) : undefined,
    image: data.image ? String(data.image) : undefined,
    gallery: Array.isArray(data.gallery)
      ? data.gallery
          .filter((item): item is { src: string; alt?: string } => Boolean(item && item.src))
          .map((item) => ({ src: String(item.src), alt: String(item.alt || "") }))
      : undefined,
    content: content.trim(),
  };
}

export function getChutesDoc() {
  return readMarkdownFile("chutes.md", "chutes-de-tarzan");
}

export function getPracticalDoc() {
  return readMarkdownFile("informations-pratiques.md", "informations-pratiques");
}

export function getDecouvrirDoc(slug: "histoire" | "peuples-et-culture" | "nature") {
  return readMarkdownFile(`decouvrir/${slug}.md`, slug);
}

export function getPartnerDoc() {
  return readMarkdownFile("devenir-partenaire.md", "devenir-partenaire");
}

export function getGuideDoc() {
  return readMarkdownFile("devenir-guide.md", "devenir-guide");
}

export function getLegalDoc(slug: "mentions-legales" | "confidentialite" | "conditions") {
  return readMarkdownFile(`legal/${slug}.md`, slug);
}

export function getArticles(): MarkdownDoc[] {
  const dir = path.join(contentRoot, "actualites");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      return readMarkdownFile(`actualites/${file}`, slug);
    })
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

export function getArticle(slug: string) {
  return getArticles().find((article) => article.slug === slug);
}

/** Very small markdown renderer for headings, lists and paragraphs */
export function markdownToHtml(markdown: string) {
  const lines = markdown.split("\n");
  const html: string[] = [];
  let inList = false;

  const flushList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushList();
      html.push(`<h2>${inline(trimmed.slice(3))}</h2>`);
      continue;
    }
    if (trimmed.startsWith("- ")) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${inline(trimmed.slice(2))}</li>`);
      continue;
    }
    flushList();
    html.push(`<p>${inline(trimmed)}</p>`);
  }
  flushList();
  return html.join("\n");
}

function inline(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(
      /\[(.+?)\]\((.+?)\)/g,
      '<a href="$2" class="text-river underline underline-offset-2 hover:text-forest">$1</a>',
    );
}
