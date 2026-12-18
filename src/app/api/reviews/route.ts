import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteReview, getReviews, saveReview } from "@/lib/db";
import { readerReviewSchema } from "@/lib/security";

export async function GET() {
  return NextResponse.json(await getReviews());
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const raw = await request.json();
    const parsed = readerReviewSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid payload" },
        { status: 400 }
      );
    }
    const saved = await saveReview(parsed.data);
    revalidateTag("reviews", "max");
    revalidatePath("/", "layout");
    revalidatePath("/books");
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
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
  await deleteReview(id);
  revalidateTag("reviews", "max");
  revalidatePath("/", "layout");
  revalidatePath("/books");
  return NextResponse.json({ deleted: true });
}
