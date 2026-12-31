import { NextResponse } from "next/server";
import { getChangelog } from "@/server/utils";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const changelog = await getChangelog(slug);

  if (!changelog) {
    return new NextResponse("Not found", { status: 404 });
  }

  const date = changelog.publishedAt.toISOString().split("T")[0];

  const markdown = [
    `# ${changelog.title}`,
    "",
    `Published: ${date}`,
    "",
    `Source: https://sentry.io/changelog/${slug}/`,
    "",
    "---",
    "",
    changelog.content,
  ].join("\n");

  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      // Same canonical URL as the HTML page's metadata.
      Link: `<https://sentry.io/changelog/${slug}/>; rel="canonical"`,
    },
  });
}
