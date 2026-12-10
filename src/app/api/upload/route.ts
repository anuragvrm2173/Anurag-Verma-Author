import { put } from "@vercel/blob";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getMediaKind, listUploadedMedia } from "@/lib/uploads";

const UPLOAD_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "public", "uploads");

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const files = await listUploadedMedia();
  return NextResponse.json(files);
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const kind = getMediaKind(file.name);
    if (!kind) {
      return NextResponse.json(
        {
          error:
            "Supported formats: JPG, PNG, WEBP, AVIF images or MP3, WAV, M4A, OGG audio.",
        },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name).toLowerCase();
    const maxBytes = kind === "audio" ? 25 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json(
        {
          error:
            kind === "audio"
              ? "Audio file must be smaller than 25MB."
              : "Image must be smaller than 10MB.",
        },
        { status: 400 }
      );
    }

    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .slice(0, 40);
    const filename = `${safeBase || kind}-${crypto
      .randomBytes(4)
      .toString("hex")}${ext}`;

    const bytes = await file.arrayBuffer();
    const buf = Buffer.from(bytes);

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(`uploads/${filename}`, buf, {
        access: "public",
        contentType: file.type || undefined,
      });
      return NextResponse.json({
        name: filename,
        url: blob.url,
        kind,
      });
    }

    try {
      if (!fs.existsSync(/*turbopackIgnore: true*/ UPLOAD_DIR)) {
        fs.mkdirSync(/*turbopackIgnore: true*/ UPLOAD_DIR, { recursive: true });
      }
      fs.writeFileSync(/*turbopackIgnore: true*/ path.join(UPLOAD_DIR, filename), buf);
      return NextResponse.json({
        name: filename,
        url: `/uploads/${filename}`,
        kind,
      });
    } catch {
      if (kind === "image" && buf.byteLength <= 2 * 1024 * 1024) {
        const mime =
          ext === ".png"
            ? "image/png"
            : ext === ".webp"
            ? "image/webp"
            : ext === ".avif"
            ? "image/avif"
            : "image/jpeg";
        return NextResponse.json({
          name: filename,
          url: `data:${mime};base64,${buf.toString("base64")}`,
          kind: "image",
        });
      }
      return NextResponse.json(
        {
          error:
            "Server storage is read-only. Connect Vercel Blob or paste a direct URL.",
        },
        { status: 500 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to upload file." },
      { status: 500 }
    );
  }
}
