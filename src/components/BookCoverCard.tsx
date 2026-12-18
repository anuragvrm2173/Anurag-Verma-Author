"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { SmartImage } from "./SmartImage";
import type { BookEdition, Locale } from "@/lib/types";
import { UI_COPY } from "@/lib/i18n";

export function BookCoverCard({
  edition,
  authorName,
  status,
  publisherName,
  locale,
  allowFlip = true,
  size = "md",
}: {
  edition: BookEdition;
  authorName: string;
  status: "published" | "coming_soon";
  publisherName: string;
  locale: Locale;
  allowFlip?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const [side, setSide] = useState<"front" | "back">("front");
  const t = UI_COPY[locale];

  const dimensions =
    size === "lg"
      ? "w-[260px] h-[390px] sm:w-[310px] sm:h-[465px]"
      : size === "sm"
      ? "w-[200px] h-[300px]"
      : "w-[235px] h-[352px] sm:w-[265px] sm:h-[398px]";

  // Detect whether the cover image is a designed cover with baked typography
  const hasCustomFront = Boolean(
    edition.frontCoverUrl &&
      (edition.frontCoverUrl.startsWith("/uploads/") ||
        edition.frontCoverUrl.startsWith("/images/covers/") ||
        edition.frontCoverUrl.includes("blob.vercel-storage.com"))
  );
  const hasCustomBack = Boolean(edition.backCoverUrl);

  return (
    <div className="flex flex-col items-center">
      <div className={`book-stage relative ${dimensions}`}>
        <div className="book-3d relative h-full w-full overflow-hidden rounded-r-md rounded-l-[3px] border border-[#D4C5A5]/30 bg-[#191817] gold-glow">
          {side === "front" ? (
            <>
              {edition.frontCoverUrl ? (
                <SmartImage
                  src={edition.frontCoverUrl}
                  alt={edition.title}
                  fill
                  sizes="(max-width: 640px) 235px, 310px"
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#292725] to-[#151515]" />
              )}
              <div className="book-spine-shadow pointer-events-none absolute inset-0" />

              {/* Editorial literary typography overlay for fine-art cover plates */}
              {!hasCustomFront && (
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#151515]/92 via-[#151515]/35 to-[#151515]/75 p-6 text-center">
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[9px] tracking-[0.28em] text-[#D4C5A5] uppercase">
                      {authorName}
                    </p>
                    <div className="mx-auto h-px w-10 bg-[#D4C5A5]/45" />
                  </div>

                  <div className="space-y-2.5 px-1">
                    <span className="inline-block rounded-full border border-[#D4C5A5]/35 bg-[#151515]/90 px-2.5 py-0.5 text-[9px] tracking-[0.2em] text-[#D4C5A5] uppercase">
                      {status === "published"
                        ? edition.language === "hi"
                          ? "हिंदी संस्करण"
                          : "Published"
                        : t.home.comingSoonBadge}
                    </span>
                    <h4 className="font-literary text-xl leading-tight font-semibold tracking-wide text-[#F1EBDD] sm:text-2xl">
                      {edition.title}
                    </h4>
                    <p className="line-clamp-2 text-[11px] leading-snug text-[#F1EBDD]/75">
                      {edition.subtitle}
                    </p>
                  </div>

                  <div className="pb-1">
                    <p className="text-[9px] tracking-[0.22em] text-[#D4C5A5]/75 uppercase">
                      {edition.language === "hi"
                        ? "हिंदी साहित्य"
                        : "Literary Edition"}
                    </p>
                  </div>
                </div>
              )}
            </>
          ) : hasCustomBack ? (
            <div className="relative h-full w-full">
              <SmartImage
                src={edition.backCoverUrl}
                alt={`${edition.title} — Back Cover`}
                fill
                sizes="(max-width: 640px) 235px, 310px"
                className="object-cover"
              />
              <div className="book-spine-shadow pointer-events-none absolute inset-0" />
            </div>
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#201E1C] via-[#171615] to-[#121110] p-6 text-left">
              <div className="book-spine-shadow pointer-events-none absolute inset-0" />
              <div className="relative z-10 space-y-3">
                <p className="text-[9px] tracking-[0.26em] text-[#D4C5A5] uppercase">
                  {edition.title}
                </p>
                <div className="h-px w-10 bg-[#D4C5A5]/40" />
                <p className="line-clamp-6 text-[11px] leading-relaxed text-[#F1EBDD]/85">
                  {edition.description}
                </p>
              </div>

              {edition.authorNote && (
                <blockquote className="relative z-10 border-l border-[#D4C5A5]/50 pl-3 font-literary text-xs italic leading-relaxed text-[#D4C5A5]/90">
                  “{edition.authorNote}”
                </blockquote>
              )}

              <div className="relative z-10 flex items-end justify-between border-t border-[#D4C5A5]/15 pt-3 text-[9px] text-[#F1EBDD]/65">
                <div>
                  <p className="tracking-widest text-[#D4C5A5] uppercase">
                    {publisherName}
                  </p>
                  <p className="mt-0.5">ISBN: {edition.isbn}</p>
                </div>
                <div className="rounded border border-[#D4C5A5]/25 bg-[#F1EBDD]/90 px-2 py-1 text-[8px] font-mono tracking-tighter text-[#151515]">
                  |||| ||| ||||
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {allowFlip && (
        <div className="mt-4 inline-flex items-center gap-1 rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1 text-[11px] shadow-sm">
          <button
            type="button"
            onClick={() => setSide("front")}
            className={`rounded-full px-3.5 py-1 transition ${
              side === "front"
                ? "bg-[#C2592B] font-semibold text-white shadow-sm"
                : "text-[#4E463F] hover:text-[#1F1B18]"
            }`}
          >
            {t.book.frontCover}
          </button>
          <button
            type="button"
            onClick={() => setSide("back")}
            className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 transition ${
              side === "back"
                ? "bg-[#2B4C7E] font-semibold text-white shadow-sm"
                : "text-[#4E463F] hover:text-[#1F1B18]"
            }`}
          >
            <RotateCcw className="h-3 w-3" />
            <span>{t.book.backCover}</span>
          </button>
        </div>
      )}
    </div>
  );
}
