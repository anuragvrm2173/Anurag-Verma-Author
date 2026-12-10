import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteJourneyMilestone,
  getJourney,
  saveJourneyMilestone,
} from "@/lib/db";
import type { JourneyMilestone } from "@/lib/types";

export async function GET() {
  return NextResponse.json(await getJourney());
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as JourneyMilestone;
    const saved = await saveJourneyMilestone(body);
    revalidatePath("/", "layout");
    revalidatePath("/journey");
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
  await deleteJourneyMilestone(id);
  revalidatePath("/", "layout");
  revalidatePath("/journey");
  return NextResponse.json({ deleted: true });
}
