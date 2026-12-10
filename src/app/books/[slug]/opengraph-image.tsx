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
            "radial-gradient(circle at 30% 30%, #292725 0%, #151515 75%)",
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
            fontSize: 20,
            letterSpacing: "0.24em",
            color: "#D4C5A5",
          }}
        >
          <span>ANURAG VERMA</span>
          <span>{statusLabel}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 66, fontWeight: 600, lineHeight: 1.1 }}>
            {title}
          </div>
          <div style={{ fontSize: 32, fontStyle: "italic", color: "#D4C5A5" }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(212, 197, 165, 0.25)",
            paddingTop: 22,
            fontSize: 20,
            color: "rgba(241, 235, 221, 0.78)",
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
