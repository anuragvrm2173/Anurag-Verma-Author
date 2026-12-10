import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteStory, getStories, saveStory } from "@/lib/db";
import type { Story } from "@/lib/types";

export async function GET(request: NextRequest) {
  const includeAll =
    request.nextUrl.searchParams.get("all") === "true" &&
    (await isAdminAuthenticated());
  return NextResponse.json(await getStories(includeAll));
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Story;
    if (!body.slug || !body.title || !body.content) {
      return NextResponse.json(
        { error: "Slug, title, and content are required." },
        { status: 400 }
      );
    }
    const saved = await saveStory(body);
    revalidatePath("/", "layout");
    revalidatePath("/stories");
    revalidatePath(`/stories/${saved.slug}`);
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json(
      { error: "Failed to save story" },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  await deleteStory(id);
  revalidatePath("/", "layout");
  revalidatePath("/stories");
  return NextResponse.json({ deleted: true });
}
