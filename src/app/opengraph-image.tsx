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
            "radial-gradient(circle at 80% 20%, #FFF1E6 0%, #FBF7F0 55%, #F4ECE0 100%)",
          color: "#1F1B18",
          padding: "64px 76px",
          border: "3px solid #DFD1BE",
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
            color: "#C2592B",
            textTransform: "uppercase",
          }}
        >
          <span>OFFICIAL AUTHOR WEBSITE</span>
          <span style={{ color: "#2B4C7E" }}>EN · हिंदी</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#1F1B18",
              textTransform: "uppercase",
            }}
          >
            {settings.authorName.en}
          </div>
          <div
            style={{
              fontSize: 36,
              fontStyle: "italic",
              color: "#C2592B",
            }}
          >
            {settings.heroTagline.en}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#4E463F",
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
            borderTop: "2px solid #DFD1BE",
            paddingTop: 22,
            fontSize: 20,
            color: "#2E6F5E",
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
