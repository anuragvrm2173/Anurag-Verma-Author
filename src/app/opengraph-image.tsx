import { ImageResponse } from "next/og";
import { getSiteSettings } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const settings = await getSiteSettings();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at 50% 30%, #292725 0%, #151515 70%)",
          color: "#F1EBDD",
          padding: "64px 76px",
          border: "2px solid rgba(212, 197, 165, 0.35)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.28em",
            color: "#D4C5A5",
            textTransform: "uppercase",
          }}
        >
          <span>OFFICIAL AUTHOR WEBSITE</span>
          <span>EN · हिंदी</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#F1EBDD",
              textTransform: "uppercase",
            }}
          >
            {settings.authorName.en}
          </div>
          <div
            style={{
              fontSize: 36,
              fontStyle: "italic",
              color: "#D4C5A5",
            }}
          >
            {settings.heroTagline.en}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "rgba(241, 235, 221, 0.78)",
              maxWidth: 920,
              lineHeight: 1.45,
            }}
          >
            {`“${settings.heroQuote.en}”`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(212, 197, 165, 0.25)",
            paddingTop: 22,
            fontSize: 20,
            color: "#D4C5A5",
            letterSpacing: "0.14em",
          }}
        >
          <span>BOOKS · THE READING ROOM · MY JOURNEY</span>
          <span>{settings.authorTitle.en}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
