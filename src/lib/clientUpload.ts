"use client";

import { upload } from "@vercel/blob/client";

export interface UploadedMediaResult {
  name: string;
  url: string;
  kind: "image" | "audio";
}

function inferKind(filename: string, mime: string): "image" | "audio" {
  const lower = filename.toLowerCase();
  if (
    mime.startsWith("audio/") ||
    [".mp3", ".wav", ".m4a", ".ogg", ".aac"].some((ext) => lower.endsWith(ext))
  ) {
    return "audio";
  }
  return "image";
}

/**
 * Uploads an image or audio file. Files larger than 4MB attempt direct-to-Blob
 * client upload first (bypassing serverless 4.5MB body limits) and gracefully
 * fall back to `/api/upload` when running locally without Vercel Blob.
 */
export async function uploadMediaFile(
  file: File
): Promise<UploadedMediaResult> {
  const kind = inferKind(file.name, file.type);

  if (file.size > 4 * 1024 * 1024) {
    try {
      const safeName = file.name
        .toLowerCase()
        .replace(/[^a-z0-9._-]/g, "-")
        .slice(0, 60);
      const blob = await upload(`uploads/${safeName}`, file, {
        access: "public",
        handleUploadUrl: "/api/upload/token",
      });
      return {
        name: file.name,
        url: blob.url,
        kind,
      };
    } catch {
      // Fall through to standard endpoint when client token is unavailable locally
    }
  }

  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || "Upload failed.");
  }
  const data = (await res.json()) as UploadedMediaResult;
  return {
    name: data.name || file.name,
    url: data.url,
    kind: data.kind || kind,
  };
}
