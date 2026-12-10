import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteReview, getReviews, saveReview } from "@/lib/db";
import type { ReaderReview } from "@/lib/types";

export async function GET() {
  return NextResponse.json(await getReviews());
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as ReaderReview;
    const saved = await saveReview(body);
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
  revalidatePath("/", "layout");
  revalidatePath("/books");
  return NextResponse.json({ deleted: true });
}
