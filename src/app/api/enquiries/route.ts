import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
} from "@/lib/db";
import type { Enquiry } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getEnquiries());
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      enquiryType?: Enquiry["enquiryType"];
      subject?: string;
      message?: string;
    };

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const created = await createEnquiry({
      name: body.name.trim(),
      email: body.email.trim(),
      enquiryType: body.enquiryType || "reader",
      subject: (body.subject || "Website Message").trim(),
      message: body.message.trim(),
    });
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit enquiry." },
      { status: 400 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as {
      id?: string;
      status?: Enquiry["status"];
    };
    if (!body.id || !body.status) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    await updateEnquiryStatus(body.id, body.status);
    return NextResponse.json({ updated: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
