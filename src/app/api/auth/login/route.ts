import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  verifyAdminPassword,
} from "@/lib/auth";
import {
  getAnalyticsSummary,
  getBooks,
  getEnquiries,
  getJourney,
  getReviews,
  getSiteSettings,
  getStories,
  getSubscribers,
} from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/security";
import { listUploadedMedia } from "@/lib/uploads";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`login:${ip}`, 10, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many sign-in attempts. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const body = (await request.json()) as {
      password?: string;
      includeSnapshot?: boolean;
    };
    const raw = typeof body.password === "string" ? body.password : "";
    const verification = verifyAdminPassword(raw);

    if (!verification.configured) {
      return NextResponse.json(
        {
          error:
            "Author dashboard credentials are not configured on this server.",
        },
        { status: 503 }
      );
    }

    if (!verification.ok) {
      return NextResponse.json(
        { error: "Invalid author passphrase." },
        { status: 401 }
      );
    }

    const isHttps =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";
    const token = createSessionToken();

    let snapshot: Record<string, unknown> | undefined;
    if (body.includeSnapshot) {
      const [
        settings,
        books,
        stories,
        journey,
        reviews,
        enquiries,
        subscribers,
        analytics,
        uploads,
      ] = await Promise.all([
        getSiteSettings(),
        getBooks(),
        getStories(true),
        getJourney(),
        getReviews(),
        getEnquiries(),
        getSubscribers(),
        getAnalyticsSummary(),
        listUploadedMedia(),
      ]);
      snapshot = {
        settings,
        books,
        stories,
        journey,
        reviews,
        enquiries,
        subscribers,
        analytics,
        uploads,
      };
    }

    const response = NextResponse.json(
      snapshot ? { authenticated: true, snapshot } : { authenticated: true }
    );
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
