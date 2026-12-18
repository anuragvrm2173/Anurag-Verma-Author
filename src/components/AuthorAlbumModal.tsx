"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Images,
  X,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { SmartImage } from "./SmartImage";
import { useDialogA11y } from "@/lib/useDialogA11y";
import type { BilingualText } from "@/lib/types";
import { pickText } from "@/lib/i18n";

export interface AlbumPhoto {
  src: string;
  caption: BilingualText;
}

export const AUTHOR_ALBUM_PHOTOS: AlbumPhoto[] = [
  {
    src: "/images/author/author-reading.jpg",
    caption: {
      en: "Between the Pages — Anurag Verma",
      hi: "पन्नों के बीच — अनुराग वर्मा",
    },
  },
  {
    src: "/images/author/author-side.jpg",
    caption: {
      en: "Quiet Reflections",
      hi: "विचारमग्न पल",
    },
  },
  {
    src: "/images/author-portrait.jpg",
    caption: {
      en: "Official Author Portrait",
      hi: "आधिकारिक लेखक पोर्ट्रेट",
    },
  },
  {
    src: "/images/author/author-courtyard.jpg",
    caption: {
      en: "Moments Along the Journey",
      hi: "यात्रा के क्षण",
    },
  },
];

export function AuthorPortraitWithAlbum({
  primarySrc,
  alt,
  caption,
  onSavePrimary,
  className = "",
}: {
  primarySrc: string;
  alt: string;
  caption?: string;
  onSavePrimary?: (nextUrl: string) => Promise<void> | void;
  className?: string;
}) {
  const { locale } = useLocale();
  const { editMode, uploadImage } = useAdminEdit();

  const [albumOpen, setAlbumOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [uploading, setUploading] = useState(false);
  const albumDialogRef = useDialogA11y(albumOpen, () => setAlbumOpen(false));

  // Ensure primarySrc is always included as the first photo if customized
  const photos: AlbumPhoto[] = [
    {
      src: primarySrc || AUTHOR_ALBUM_PHOTOS[0].src,
      caption: AUTHOR_ALBUM_PHOTOS.find((p) => p.src === primarySrc)
        ?.caption || {
        en: caption || "Anurag Verma",
        hi: caption || "अनुराग वर्मा",
      },
    },
    ...AUTHOR_ALBUM_PHOTOS.filter((p) => p.src !== primarySrc),
  ];

  useEffect(() => {
    if (!albumOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setAlbumOpen(false);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [albumOpen, photos.length]);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !onSavePrimary) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      if (url) await onSavePrimary(url);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={() => {
          setActiveIndex(0);
          setAlbumOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setActiveIndex(0);
            setAlbumOpen(true);
          }
        }}
        className={`group/album relative h-full w-full cursor-pointer overflow-hidden ${className}`}
        aria-label={
          locale === "hi" ? "लेखक फोटो एल्बम खोलें" : "Open Author Photo Album"
        }
      >
        <SmartImage
          src={primarySrc || AUTHOR_ALBUM_PHOTOS[0].src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 768px) 92vw, 380px"
          className="object-cover object-top transition-transform duration-300 group-hover/album:scale-[1.03]"
        />

        {/* Hover Album Preview Overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#1F1B18]/80 via-[#1F1B18]/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover/album:opacity-100">
          <div className="flex items-end justify-between gap-3">
            {/* Fanned mini album stack */}
            <div className="flex items-center -space-x-3">
              {photos.slice(0, 4).map((p, idx) => (
                <div
                  key={p.src}
                  style={{
                    transform: `rotate(${(idx - 1.5) * 5}deg)`,
                  }}
                  className="h-14 w-11 overflow-hidden rounded-md border-2 border-white bg-[#FBF7F0] shadow-lg transition-transform duration-300 group-hover/album:translate-y-0"
                >
                  <SmartImage
                    src={p.src}
                    alt=""
                    width={44}
                    height={56}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD1BE] bg-white/95 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#C2592B] uppercase shadow-lg">
              <Images className="h-3.5 w-3.5" />
              <span>
                {locale === "hi"
                  ? `एल्बम देखें (${photos.length})`
                  : `View Album (${photos.length})`}
              </span>
            </span>
          </div>
        </div>

        {/* Always-subtle corner indicator on touch/mobile */}
        <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#DFD1BE] bg-white/92 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#1F1B18] uppercase shadow-xs transition-opacity group-hover/album:opacity-0">
          <Images className="h-3 w-3 text-[#C2592B]" />
          <span>{photos.length}</span>
        </div>

        {/* Visual Edit Mode Upload Button */}
        {editMode && onSavePrimary && (
          <label
            onClick={(e) => e.stopPropagation()}
            className="gold-shimmer-btn absolute top-3 left-3 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold tracking-wider uppercase shadow-lg"
          >
            <ImagePlus className="h-3.5 w-3.5" />
            <span>{uploading ? "Uploading..." : "Change Photo"}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        )}
      </div>

      {/* Full Album Lightbox Modal */}
      {albumOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Author Photo Album"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1B18]/55 p-4 backdrop-blur-md"
          onClick={() => setAlbumOpen(false)}
        >
          <div
            ref={albumDialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col gap-5 rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-5 text-[#1F1B18] shadow-[0_30px_80px_-20px_rgba(31,27,24,0.35)] sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-[#E5DACB] pb-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.24em] text-[#C2592B] uppercase">
                  {locale === "hi"
                    ? `लेखक फोटो एल्बम · ${activeIndex + 1} / ${photos.length}`
                    : `Author Photo Album · ${activeIndex + 1} / ${photos.length}`}
                </p>
                <h3 className="mt-0.5 font-literary text-2xl font-semibold text-[#1F1B18]">
                  {pickText(photos[activeIndex].caption, locale)}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close album"
                onClick={() => setAlbumOpen(false)}
                className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-2 text-[#4E463F] transition hover:border-[#C2592B] hover:text-[#C2592B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Active Image Stage */}
            <div className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#E5DACB] bg-[#F4ECE0]">
              <SmartImage
                src={photos[activeIndex].src}
                alt={pickText(photos[activeIndex].caption, locale)}
                width={900}
                height={1100}
                className="max-h-[62vh] w-auto object-contain"
              />

              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveIndex(
                    (i) => (i - 1 + photos.length) % photos.length
                  )
                }
                className="absolute left-3 rounded-full border border-[#DFD1BE] bg-white/90 p-2.5 text-[#1F1B18] shadow-md transition hover:bg-[#C2592B] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setActiveIndex((i) => (i + 1) % photos.length)
                }
                className="absolute right-3 rounded-full border border-[#DFD1BE] bg-white/90 p-2.5 text-[#1F1B18] shadow-md transition hover:bg-[#C2592B] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center justify-center gap-3 overflow-x-auto pb-1">
              {photos.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-16 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    idx === activeIndex
                      ? "scale-105 border-[#C2592B] shadow-sm"
                      : "border-transparent opacity-60 hover:opacity-95"
                  }`}
                >
                  <SmartImage
                    src={photo.src}
                    alt={pickText(photo.caption, locale)}
                    width={56}
                    height={64}
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
