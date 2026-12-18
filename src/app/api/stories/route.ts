import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteStory, getStories, saveStory } from "@/lib/db";
import { storySchema } from "@/lib/security";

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
    const raw = await request.json();
    const parsed = storySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Slug, title, and content are required.",
        },
        { status: 400 }
      );
    }
    const saved = await saveStory(parsed.data);
    revalidateTag("stories", "max");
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
  revalidateTag("stories", "max");
  revalidatePath("/", "layout");
  revalidatePath("/stories");
  return NextResponse.json({ deleted: true });
}
