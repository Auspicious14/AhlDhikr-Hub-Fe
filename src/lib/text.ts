/** Plain text from markdown or HTML, for previews and metadata. Render the result as text only. */
export const toPlainText = (source: string): string =>
  source
    .replace(/<[^>]*>/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__|`)/g, "")
    .replace(/^\s*(#{1,6}|>|[-*+])\s+/gm, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** JSON for a <script> tag: `<` is escaped so content cannot close the tag. */
export const toJsonLd = (data: unknown): string => JSON.stringify(data).replace(/</g, "\\u003c");
