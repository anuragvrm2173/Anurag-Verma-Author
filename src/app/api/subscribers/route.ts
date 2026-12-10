import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { addSubscriber, getSubscribers } from "@/lib/db";
import type { Locale } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getSubscribers());
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      name?: string;
      preferredLanguage?: Locale;
      bookInterest?: string;
    };
    const email = body.email?.trim() || "";
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    const sub = await addSubscriber(
      email,
      body.name || "",
      body.preferredLanguage === "hi" ? "hi" : "en",
      body.bookInterest?.trim() || ""
    );
    return NextResponse.json(sub, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to subscribe." },
      { status: 400 }
    );
  }
}
