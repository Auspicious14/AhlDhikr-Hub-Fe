import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ["p", "br", "strong", "b", "em", "i", "ul", "ol", "li", "blockquote", "h2", "h3", "h4", "code", "hr", "span", "a"],
  allowedAttributes: { a: ["href", "rel", "target"], span: ["class"] },
  allowedSchemes: ["http", "https"],
  transformTags: { a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer", target: "_blank" }) },
};

/**
 * Turns model output (markdown or HTML) into safe HTML.
 * The text comes from a language model that reads user input, so it is never trusted.
 */
export const renderAnswer = (source: string): string => {
  const html = marked.parse(source, { async: false }) as string;
  const clean = sanitizeHtml(html, OPTIONS);
  // Highlight inline citations such as [2]. Older answers use [Source: ...].
  return clean.replace(/\[(?:\d+|Source:[^\]<>]*)\]/g, (m) => `<span class="citation">${m}</span>`);
};
