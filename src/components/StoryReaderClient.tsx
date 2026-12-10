"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Moon,
  Share2,
  Sun,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { EditableText } from "./inline/EditableText";
import { StoryInlineEditorButton } from "./inline/StoryInlineModal";
import { AudioReadingPlayer } from "./AudioReadingPlayer";
import { QuoteCardButton } from "./QuoteCardModal";
import { STORY_CATEGORIES, UI_COPY } from "@/lib/i18n";
import type { Story } from "@/lib/types";

export function StoryReaderClient({
  story: initialStory,
  related,
}: {
  story: Story;
  related: Story[];
}) {
  const { locale } = useLocale();
  const { saveStory } = useAdminEdit();
  const t = UI_COPY[locale].stories;

  const [story, setStory] = useState<Story>(initialStory);
  const [prevStory, setPrevStory] = useState<Story>(initialStory);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [paperMode, setPaperMode] = useState<"dark" | "ivory">("dark");
  const [copied, setCopied] = useState(false);

  if (initialStory !== prevStory) {
    setPrevStory(initialStory);
    setStory(initialStory);
  }

  const sizeClass =
    fontSize === "lg"
      ? "text-xl sm:text-2xl leading-[2]"
      : fontSize === "sm"
      ? "text-base sm:text-lg leading-[1.85]"
      : "text-lg sm:text-xl leading-[1.95]";

  function getShareUrl() {
    if (typeof window === "undefined") return "";
    return window.location.href;
  }

  function handleCopy() {
    const url = getShareUrl();
    if (!url) return;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleWhatsApp() {
    const url = getShareUrl();
    const text = `${story.title} — Anurag Verma\n${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        paperMode === "ivory"
          ? "bg-[#F1EBDD] text-[#1D1B19]"
          : "cinematic-vignette text-[#F1EBDD]"
      }`}
    >
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/stories"
            className={`text-xs tracking-[0.18em] uppercase hover:underline ${
              paperMode === "ivory" ? "text-[#5E4E34]" : "text-[#D4C5A5]"
            }`}
          >
            {t.backToRoom}
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <StoryInlineEditorButton
              story={story}
              mode="edit"
              onSaved={(saved) => setStory(saved)}
            />
            <div
              className={`inline-flex items-center rounded-full border p-0.5 text-[11px] ${
                paperMode === "ivory"
                  ? "border-[#292725]/20 bg-white/60"
                  : "border-[#D4C5A5]/25 bg-[#292725]/70"
              }`}
            >
              {(["sm", "md", "lg"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`rounded-full px-2.5 py-1 uppercase transition ${
                    fontSize === sz
                      ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  {sz === "sm" ? "A-" : sz === "md" ? "A" : "A+"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setPaperMode((m) => (m === "dark" ? "ivory" : "dark"))
              }
              aria-label="Toggle reading theme"
              className={`rounded-full border p-2 transition ${
                paperMode === "ivory"
                  ? "border-[#292725]/20 bg-white/70 text-[#292725]"
                  : "border-[#D4C5A5]/25 bg-[#292725]/70 text-[#D4C5A5]"
              }`}
            >
              {paperMode === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <header
          className={`mt-10 border-b pb-8 ${
            paperMode === "ivory"
              ? "border-[#292725]/15"
              : "border-[#D4C5A5]/20"
          }`}
        >
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.18em] uppercase">
            <span
              className={
                paperMode === "ivory" ? "text-[#7A6440]" : "text-[#D4C5A5]"
              }
            >
              {STORY_CATEGORIES[story.category]?.[locale] ?? story.category}
            </span>
            <span>·</span>
            <span>{story.language === "hi" ? "हिंदी" : "English"}</span>
          </div>

          <h1 className="mt-4 font-literary text-4xl leading-tight sm:text-5xl">
            <EditableText
              value={story.title}
              label="Story Title"
              onSave={async (next) => {
                const saved = await saveStory({ ...story, title: next });
                if (saved) setStory(saved);
              }}
            />
          </h1>
          {story.subtitle && (
            <p
              className={`mt-3 font-literary text-xl italic ${
                paperMode === "ivory" ? "text-[#5A5247]" : "text-[#D4C5A5]/90"
              }`}
            >
              <EditableText
                value={story.subtitle}
                label="Story Subtitle"
                onSave={async (next) => {
                  const saved = await saveStory({ ...story, subtitle: next });
                  if (saved) setStory(saved);
                }}
              />
            </p>
          )}

          <div
            className={`mt-6 flex flex-wrap items-center gap-5 text-xs ${
              paperMode === "ivory" ? "text-[#5A5247]" : "text-[#F1EBDD]/60"
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {story.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {story.readingTimeMinutes} {t.minRead}
            </span>
          </div>
        </header>

        <div className="mt-8">
          <AudioReadingPlayer
            audioUrl={story.audioUrl}
            title={story.title}
            onSaveAudio={async (nextUrl) => {
              const saved = await saveStory({ ...story, audioUrl: nextUrl });
              if (saved) setStory(saved);
            }}
          />
        </div>

        <div
          className={`mt-10 space-y-6 font-literary whitespace-pre-line ${sizeClass}`}
        >
          <EditableText
            value={story.content}
            label="Full Story Content"
            multiline
            onSave={async (next) => {
              const saved = await saveStory({ ...story, content: next });
              if (saved) setStory(saved);
            }}
          />
        </div>

        <div
          className={`mt-14 flex flex-col justify-between gap-6 border-y py-7 sm:flex-row sm:items-center ${
            paperMode === "ivory"
              ? "border-[#292725]/15"
              : "border-[#D4C5A5]/20"
          }`}
        >
          <div>
            <p
              className={`text-xs tracking-[0.2em] uppercase ${
                paperMode === "ivory" ? "text-[#7A6440]" : "text-[#D4C5A5]"
              }`}
            >
              {story.language === "hi" ? "अनुराग वर्मा" : "Anurag Verma"}
            </p>
            <p className="mt-1 text-xs opacity-70">{t.shareStory}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <QuoteCardButton
              defaultQuote={story.excerpt || story.content.slice(0, 220)}
              sourceTitle={story.title}
              authorName={
                story.language === "hi" ? "अनुराग वर्मा" : "Anurag Verma"
              }
              compact
            />
            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{t.shareWhatsApp}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs tracking-wider uppercase transition ${
                paperMode === "ivory"
                  ? "border-[#292725]/30 text-[#1D1B19] hover:bg-black/5"
                  : "border-[#D4C5A5]/35 text-[#F1EBDD] hover:border-[#D4C5A5]"
              }`}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? t.linkCopied : t.copyLink}</span>
            </button>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-literary text-2xl sm:text-3xl">
              {t.relatedStories}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/stories/${item.slug}`}
                  className={`group rounded-2xl border p-6 transition ${
                    paperMode === "ivory"
                      ? "border-[#292725]/15 bg-white/50 hover:border-[#7A6440]"
                      : "border-[#D4C5A5]/15 bg-[#292725]/35 hover:border-[#D4C5A5]/45"
                  }`}
                >
                  <span
                    className={`text-[10px] tracking-[0.18em] uppercase ${
                      paperMode === "ivory"
                        ? "text-[#7A6440]"
                        : "text-[#D4C5A5]"
                    }`}
                  >
                    {item.language === "hi" ? "हिंदी" : "English"} ·{" "}
                    {item.readingTimeMinutes} {t.minRead}
                  </span>
                  <h3 className="mt-2 font-literary text-xl group-hover:underline">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs opacity-75">
                    <span>{t.readFull}</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
