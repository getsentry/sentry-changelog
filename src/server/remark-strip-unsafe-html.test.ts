import { compileMDX } from "next-mdx-remote/rsc";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { mdxOptions } from "./mdxOptions";

async function render(source: string) {
  const { content } = await compileMDX({
    source,
    options: { mdxOptions } as never,
  });
  return renderToStaticMarkup(content);
}

describe("remarkStripUnsafeHtml", () => {
  it("removes tags that can run code or load other pages", async () => {
    const html = await render(
      [
        "Before",
        "",
        "<script>alert(1)</script>",
        "",
        '<iframe src="https://example.com"></iframe>',
        "",
        'Inline <style>{"body{display:none}"}</style> text',
        "",
        "After",
      ].join("\n"),
    );

    expect(html).not.toMatch(/<script|<iframe|<style/);
    expect(html).toContain("Before");
    expect(html).toContain("Inline");
    expect(html).toContain("After");
  });

  it("keeps allowed tags and tags in code", async () => {
    const html = await render(
      'Use `<script>` tags. <img src="/a.png" alt="A" />\n\n```html\n<script></script>\n```',
    );

    expect(html).toContain('<img src="/a.png" alt="A"/>');
    expect(html).toContain("&lt;script&gt;");
  });
});
