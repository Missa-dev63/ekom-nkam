import { markdownToHtml } from "@/lib/content";

export function MarkdownBody({ content }: { content: string }) {
  return (
    <div
      className="prose-ekom max-w-3xl"
      dangerouslySetInnerHTML={{ __html: markdownToHtml(content) }}
    />
  );
}
