/**
 * Markdown utility functions.
 *
 * Security note: react-markdown is used for rendering on the client side.
 * The `rehype-raw` plugin is NEVER used, ensuring that raw HTML in user
 * input is escaped rather than rendered.
 */

/**
 * Strips markdown formatting to produce plain text (for summaries, meta descriptions).
 * This is a simple implementation; for production consider using a proper
 * markdown-to-text library.
 */
export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/#{1,6}\s/g, "") // Headers
    .replace(/\*\*(.+?)\*\*/g, "$1") // Bold
    .replace(/\*(.+?)\*/g, "$1") // Italic
    .replace(/`{1,3}[^`]*`{1,3}/g, "") // Inline/block code
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Links
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1") // Images
    .replace(/>\s/g, "") // Blockquotes
    .replace(/[-*+]\s/g, "") // List markers
    .replace(/\n{2,}/g, "\n") // Multiple newlines
    .trim();
}

/**
 * Extract the first N characters of plain text from markdown content.
 */
export function markdownExcerpt(markdown: string, maxLength: number = 200): string {
  const plain = stripMarkdown(markdown);
  if (plain.length <= maxLength) return plain;
  return plain.slice(0, maxLength).trimEnd() + "...";
}
