import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  createEnquiry,
  getEnquiries,
  getSiteSettings,
  updateEnquiryStatus,
} from "@/lib/db";
import { sendEnquiryNotificationEmail } from "@/lib/email";
import {
  checkRateLimit,
  enquiryCreateSchema,
  enquiryUpdateSchema,
  getClientIp,
  isHoneypotTriggered,
} from "@/lib/security";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getEnquiries());
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`enquiry:${ip}`, 6, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `You have sent several messages recently. Please wait ${rate.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const raw = (await request.json()) as Record<string, unknown>;
    if (isHoneypotTriggered(raw.website)) {
      return NextResponse.json(
        { id: "accepted", accepted: true },
        { status: 201 }
      );
    }

    const parsed = enquiryCreateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please provide valid name, email, and message details.",
        },
        { status: 400 }
      );
    }

    const created = await createEnquiry({
      name: parsed.data.name,
      email: parsed.data.email,
      enquiryType: parsed.data.enquiryType,
      subject: parsed.data.subject || "Website Message",
      message: parsed.data.message,
    });
    const settings = await getSiteSettings().catch(() => null);
    await sendEnquiryNotificationEmail(
      created,
      settings?.contactEmail || "vanuragverma2173@gmail.com"
    ).catch(() => {});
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
    const raw = await request.json();
    const parsed = enquiryUpdateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid payload" },
        { status: 400 }
      );
    }
    await updateEnquiryStatus(parsed.data.id, parsed.data.status);
    return NextResponse.json({ updated: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
