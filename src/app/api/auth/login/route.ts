import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getExpectedAdminPassword,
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
import { listUploadedMedia } from "@/lib/uploads";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      password?: string;
      includeSnapshot?: boolean;
    };
    const expected = getExpectedAdminPassword().trim();
    const raw = body.password ?? "";
    if (!raw || (raw !== expected && raw.trim() !== expected)) {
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
