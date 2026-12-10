import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { isAdminAuthenticated } from "@/lib/auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const AUDIO_EXT = new Set([".mp3", ".wav", ".m4a", ".ogg", ".aac"]);

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!fs.existsSync(UPLOAD_DIR)) {
    return NextResponse.json([]);
  }
  const files = fs
    .readdirSync(UPLOAD_DIR)
    .filter((f) => {
      const ext = path.extname(f).toLowerCase();
      return IMAGE_EXT.has(ext) || AUDIO_EXT.has(ext);
    })
    .map((f) => ({
      name: f,
      url: `/uploads/${f}`,
      kind: AUDIO_EXT.has(path.extname(f).toLowerCase()) ? "audio" : "image",
    }));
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

    const ext = path.extname(file.name).toLowerCase();
    const isImage = IMAGE_EXT.has(ext);
    const isAudio = AUDIO_EXT.has(ext);
    if (!isImage && !isAudio) {
      return NextResponse.json(
        {
          error:
            "Supported formats: JPG, PNG, WEBP, AVIF images or MP3, WAV, M4A, OGG audio.",
        },
        { status: 400 }
      );
    }

    const maxBytes = isAudio ? 25 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json(
        {
          error: isAudio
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
    const filename = `${safeBase || (isAudio ? "audio" : "image")}-${crypto
      .randomBytes(4)
      .toString("hex")}${ext}`;

    const bytes = await file.arrayBuffer();
    const buf = Buffer.from(bytes);

    try {
      if (!fs.existsSync(UPLOAD_DIR)) {
        fs.mkdirSync(UPLOAD_DIR, { recursive: true });
      }
      fs.writeFileSync(path.join(UPLOAD_DIR, filename), buf);
      return NextResponse.json({
        name: filename,
        url: `/uploads/${filename}`,
        kind: isAudio ? "audio" : "image",
      });
    } catch {
      // Read-only serverless filesystem fallback (Vercel): return data URL for small images
      if (isImage && buf.byteLength <= 2 * 1024 * 1024) {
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
            "Server storage is read-only. Paste an external image/audio URL or connect cloud Blob storage.",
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
