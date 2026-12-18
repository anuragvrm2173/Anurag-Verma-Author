import { ImageResponse } from "next/og";
import { getBookBySlug } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function BookOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  const title = book?.editions.en.title || "Anurag Verma";
  const subtitle =
    book?.editions.en.subtitle || "Stories that stay. Words that remember.";
  const statusLabel =
    book?.status === "published" ? "PUBLISHED EDITION" : "COMING SOON";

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
            "radial-gradient(circle at 25% 25%, #FFF1E6 0%, #FBF7F0 58%, #F4ECE0 100%)",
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
            fontSize: 20,
            letterSpacing: "0.24em",
            color: "#C2592B",
          }}
        >
          <span>ANURAG VERMA</span>
          <span style={{ color: "#2E6F5E" }}>{statusLabel}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 66, fontWeight: 600, lineHeight: 1.1, color: "#1F1B18" }}>
            {title}
          </div>
          <div style={{ fontSize: 32, fontStyle: "italic", color: "#4E463F" }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            borderTop: "2px solid #DFD1BE",
            paddingTop: 22,
            fontSize: 20,
            color: "#2B4C7E",
            letterSpacing: "0.12em",
          }}
        >
          ENGLISH & HINDI EDITIONS · OFFICIAL AUTHOR WEBSITE
        </div>
      </div>
    ),
    { ...size }
  );
}
