import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { exportBackupSnapshot, importBackupSnapshot } from "@/lib/db";
import {
  bookSchema,
  journeyMilestoneSchema,
  readerReviewSchema,
  siteSettingsSchema,
  storySchema,
} from "@/lib/security";

const backupRestoreSchema = z.object({
  version: z.number().optional(),
  settings: siteSettingsSchema.optional(),
  books: z.array(bookSchema).optional(),
  stories: z.array(storySchema).optional(),
  journey: z.array(journeyMilestoneSchema).optional(),
  reviews: z.array(readerReviewSchema).optional(),
  enquiries: z
    .array(
      z.object({
        id: z.string().min(1).max(120),
        name: z.string().min(1).max(120),
        email: z.string().email().max(180),
        enquiryType: z.enum([
          "book",
          "signed_copy",
          "speaking",
          "collaboration",
          "publisher_media",
          "reader",
        ]),
        subject: z.string().max(200),
        message: z.string().max(5000),
        status: z.enum(["unread", "read", "archived"]),
        createdAt: z.string().max(80),
      })
    )
    .optional(),
  subscribers: z
    .array(
      z.object({
        id: z.string().min(1).max(120),
        email: z.string().email().max(180),
        name: z.string().max(120),
        preferredLanguage: z.enum(["en", "hi"]),
        bookInterests: z.array(z.string().max(120)).optional(),
        createdAt: z.string().max(80),
      })
    )
    .optional(),
  siteVisits: z.number().int().min(0).optional(),
});

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const snapshot = await exportBackupSnapshot();
  const download = request.nextUrl.searchParams.get("download") === "1";
  const dateTag = new Date().toISOString().slice(0, 10);
  const headers: Record<string, string> = {};
  if (download) {
    headers["Content-Disposition"] =
      `attachment; filename="anurag-verma-backup-${dateTag}.json"`;
  }
  return NextResponse.json(snapshot, { headers });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const raw = await request.json();
    const parsed = backupRestoreSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Backup JSON did not match expected schema.",
        },
        { status: 400 }
      );
    }

    const result = await importBackupSnapshot(parsed.data);
    revalidateTag("site-settings", "max");
    revalidateTag("books", "max");
    revalidateTag("stories", "max");
    revalidateTag("journey", "max");
    revalidateTag("reviews", "max");
    revalidatePath("/", "layout");
    revalidatePath("/books");
    revalidatePath("/stories");
    revalidatePath("/journey");
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to restore backup JSON." },
      { status: 400 }
    );
  }
}
