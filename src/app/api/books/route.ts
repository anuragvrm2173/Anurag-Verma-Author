import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteBook, getBooks, saveBook } from "@/lib/db";
import type { Book } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getBooks());
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Book;
    if (!body.slug || !body.editions?.en?.title) {
      return NextResponse.json(
        { error: "Slug and English title are required." },
        { status: 400 }
      );
    }
    const saved = saveBook(body);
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
  deleteBook(id);
  return NextResponse.json({ deleted: true });
}
