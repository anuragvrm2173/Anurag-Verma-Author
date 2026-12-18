import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteBook, getBooks, saveBook } from "@/lib/db";
import { bookSchema } from "@/lib/security";

export async function GET() {
  return NextResponse.json(await getBooks());
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const raw = await request.json();
    const parsed = bookSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Invalid book payload.",
        },
        { status: 400 }
      );
    }
    if (!parsed.data.editions.en.title) {
      return NextResponse.json(
        { error: "Slug and English title are required." },
        { status: 400 }
      );
    }
    const saved = await saveBook(parsed.data);
    revalidateTag("books", "max");
    revalidatePath("/", "layout");
    revalidatePath("/books");
    revalidatePath(`/books/${saved.slug}`);
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json({ error: "Failed to save book" }, { status: 400 });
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
  await deleteBook(id);
  revalidateTag("books", "max");
  revalidatePath("/", "layout");
  revalidatePath("/books");
  return NextResponse.json({ deleted: true });
}
