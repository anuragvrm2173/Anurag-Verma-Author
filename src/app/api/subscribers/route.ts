import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { addSubscriber, getSiteSettings, getSubscribers } from "@/lib/db";
import { sendSubscriberWelcomeEmail } from "@/lib/email";
import {
  checkRateLimit,
  getClientIp,
  isHoneypotTriggered,
  subscriberCreateSchema,
} from "@/lib/security";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getSubscribers());
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`subscribe:${ip}`, 8, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please try again in ${rate.retryAfterSeconds} seconds.`,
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

    const parsed = subscriberCreateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    const sub = await addSubscriber(
      parsed.data.email,
      parsed.data.name,
      parsed.data.preferredLanguage,
      parsed.data.bookInterest
    );
    const settings = await getSiteSettings().catch(() => null);
    await sendSubscriberWelcomeEmail(
      sub,
      settings?.authorName.en || "Anurag Verma"
    ).catch(() => {});
    return NextResponse.json(sub, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to subscribe." },
      { status: 400 }
    );
  }
}
