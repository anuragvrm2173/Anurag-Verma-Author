import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getAnalyticsSummary,
  incrementStoryViews,
  recordVisit,
} from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getAnalyticsSummary());
}

export async function POST(request: NextRequest) {
  try {
    const raw = await request.text();
    if (raw) {
      const body = JSON.parse(raw) as { type?: string; slug?: string };
      if (
        body.type === "story_view" &&
        typeof body.slug === "string" &&
        /^[a-z0-9-]+$/.test(body.slug)
      ) {
        await incrementStoryViews(body.slug);
        revalidateTag("stories", "max");
        return NextResponse.json({ recorded: true });
      }
    }
  } catch {
    // Fallback to default site visit recording if body is empty/non-JSON
  }

  const count = await recordVisit("site_visits");
  return NextResponse.json({ siteVisits: count });
}
