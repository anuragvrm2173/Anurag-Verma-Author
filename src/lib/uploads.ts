import { list } from "@vercel/blob";
import fs from "node:fs";
import path from "node:path";

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const AUDIO_EXT = new Set([".mp3", ".wav", ".m4a", ".ogg", ".aac"]);

export interface UploadedMediaItem {
  name: string;
  url: string;
  kind: "image" | "audio";
}

export function getMediaKind(filenameOrUrl: string): "image" | "audio" | null {
  const clean = filenameOrUrl.split("?")[0];
  const ext = path.extname(clean).toLowerCase();
  if (IMAGE_EXT.has(ext)) return "image";
  if (AUDIO_EXT.has(ext)) return "audio";
  return null;
}

export async function listUploadedMedia(): Promise<UploadedMediaItem[]> {
  const items: UploadedMediaItem[] = [];
  const seenUrls = new Set<string>();

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { blobs } = await list({ prefix: "uploads/", limit: 100 });
      for (const blob of blobs) {
        const kind = getMediaKind(blob.pathname) || "image";
        if (!seenUrls.has(blob.url)) {
          seenUrls.add(blob.url);
          items.push({
            name: path.basename(blob.pathname),
            url: blob.url,
            kind,
          });
        }
      }
    } catch {
      // Ignore Blob listing failure and fall back to local files
    }
  }

  const uploadDir = path.join(/*turbopackIgnore: true*/ process.cwd(), "public", "uploads");
  try {
    if (fs.existsSync(/*turbopackIgnore: true*/ uploadDir)) {
      const files = fs.readdirSync(/*turbopackIgnore: true*/ uploadDir);
      for (const f of files) {
        const kind = getMediaKind(f);
        if (!kind) continue;
        const url = `/uploads/${f}`;
        if (!seenUrls.has(url)) {
          seenUrls.add(url);
          items.push({ name: f, url, kind });
        }
      }
    }
  } catch {
    // Ignore local read errors on read-only FS
  }

  return items;
}
