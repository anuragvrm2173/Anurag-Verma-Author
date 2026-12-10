import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAnalyticsSummary, recordVisit } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getAnalyticsSummary());
}

export async function POST() {
  const count = await recordVisit("site_visits");
  return NextResponse.json({ siteVisits: count });
}
