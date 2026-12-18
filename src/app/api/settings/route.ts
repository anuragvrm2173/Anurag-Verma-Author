import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSiteSettings, updateSiteSettings } from "@/lib/db";
import { siteSettingsSchema } from "@/lib/security";

export async function GET() {
  return NextResponse.json(await getSiteSettings());
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const raw = await request.json();
    const parsed = siteSettingsSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Invalid site settings payload.",
        },
        { status: 400 }
      );
    }
    const saved = await updateSiteSettings(parsed.data);
    revalidateTag("site-settings", "max");
    revalidatePath("/", "layout");
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
