import * as Sentry from "@sentry/nextjs";
import { NextResponse } from "next/server";
import { getChangelog } from "@/server/utils";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  try {
    const entry = await getChangelog(slug);
    if (!entry?.published) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    const { published: _published, ...changelog } = entry;

    // No explicit Cache-Control: getsentry reads this API for broadcast
    // targeting, so a deploy must change the response at once.
    return NextResponse.json(changelog);
  } catch (error) {
    Sentry.captureException(error);
    return NextResponse.json(
      { error: "Failed to fetch changelog" },
      { status: 500 },
    );
  }
}
