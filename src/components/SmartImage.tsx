"use client";

import Image, { type ImageProps } from "next/image";

function shouldBypassOptimizer(src: ImageProps["src"]): boolean {
  if (typeof src !== "string") return false;
  if (src.startsWith("/") && !src.startsWith("//")) return false;
  try {
    const url = new URL(src);
    return !url.hostname.endsWith(".vercel-storage.com");
  } catch {
    return true;
  }
}

export function SmartImage({
  src,
  alt,
  unoptimized,
  ...rest
}: ImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      unoptimized={unoptimized ?? shouldBypassOptimizer(src)}
      {...rest}
    />
  );
}
