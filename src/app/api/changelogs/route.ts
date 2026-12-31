import * as Sentry from "@sentry/nextjs";
import { NextResponse } from "next/server";
import { getChangelogs } from "@/server/utils";

const MAX_SEARCH_LENGTH = 100;
const MAX_CATEGORY_LENGTH = 100;
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

function isValidDate(str: string): boolean {
  const date = Date.parse(str);
  return !Number.isNaN(date);
}

function isAfterUpperBound(publishedAt: number, to: string): boolean {
  const cutoff = new Date(to);
  if (DATE_ONLY.test(to)) {
    cutoff.setUTCDate(cutoff.getUTCDate() + 1);
    return publishedAt >= cutoff.getTime();
  }
  return publishedAt > cutoff.getTime();
}

function sanitizeSearch(term: string): string {
  return term.trim().slice(0, MAX_SEARCH_LENGTH);
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const category = searchParams
      .get("category")
      ?.slice(0, MAX_CATEGORY_LENGTH);
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const searchRaw = searchParams.get("search");
    const search = searchRaw ? sanitizeSearch(searchRaw) : null;
    const limit = Math.min(
      Math.max(1, Number(searchParams.get("limit")) || 20),
      100,
    );
    const offset = Math.max(0, Number(searchParams.get("offset")) || 0);

    if (from && !isValidDate(from)) {
      return NextResponse.json(
        { error: "Invalid 'from' date format" },
        { status: 400 },
      );
    }
    if (to && !isValidDate(to)) {
      return NextResponse.json(
        { error: "Invalid 'to' date format" },
        { status: 400 },
      );
    }

    const fromTime = from ? new Date(from).getTime() : null;
    const term = search?.replace(/\s+/g, " ").toLowerCase();

    const changelogs = (await getChangelogs())
      .filter((entry) => {
        // getsentry copies every entry in this list into "What's New".
        if (!entry.inProductWhatsNew) {
          return false;
        }
        const time = entry.publishedAt.getTime();
        if (fromTime !== null && time < fromTime) {
          return false;
        }
        if (to && isAfterUpperBound(time, to)) {
          return false;
        }
        if (
          term &&
          !entry.title.toLowerCase().includes(term) &&
          !entry.summary?.toLowerCase().includes(term)
        ) {
          return false;
        }
        return (
          !category || entry.categories.some(({ name }) => name === category)
        );
      })
      .slice(offset, offset + limit);

    return NextResponse.json(changelogs);
  } catch (error) {
    Sentry.captureException(error);
    return NextResponse.json(
      { error: "Failed to fetch changelogs" },
      { status: 500 },
    );
  }
}
