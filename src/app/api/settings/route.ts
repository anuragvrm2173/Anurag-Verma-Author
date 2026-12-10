import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSiteSettings, updateSiteSettings } from "@/lib/db";
import type { SiteSettings } from "@/lib/types";

export async function GET() {
  return NextResponse.json(await getSiteSettings());
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as SiteSettings;
    const saved = await updateSiteSettings(body);
    revalidatePath("/", "layout");
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
