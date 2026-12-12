import { SKIP, visit } from "unist-util-visit";

// HTML tags that an entry may use. Every other tag (for example <script>,
// <iframe>, <style>, <form> or <meta>) is removed, because the page is served
// on sentry.io and the CSP allows inline scripts.
const ALLOWED_TAGS = new Set([
  "a",
  "b",
  "blockquote",
  "br",
  "code",
  "del",
  "details",
  "div",
  "em",
  "figcaption",
  "figure",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "img",
  "kbd",
  "li",
  "ol",
  "p",
  "picture",
  "pre",
  "s",
  "source",
  "span",
  "strong",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "th",
  "thead",
  "tr",
  "u",
  "ul",
  "video",
]);

/** Removes HTML tags from entry content that are not in ALLOWED_TAGS. */
export default function remarkStripUnsafeHtml() {
  // `any` as in the sibling plugins: unist-util-visit 4 and @types/mdast 4 use
  // different unist types.
  return (tree: any) => {
    visit(tree, (node: any, index, parent: any) => {
      if (
        (node.type === "mdxJsxFlowElement" ||
          node.type === "mdxJsxTextElement") &&
        !ALLOWED_TAGS.has(node.name ?? "") &&
        parent &&
        index !== undefined
      ) {
        parent.children.splice(index, 1);
        return [SKIP, index];
      }
    });
  };
}
