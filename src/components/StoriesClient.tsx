"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { EditableCopy } from "./inline/EditableText";
import { StoryInlineEditorButton } from "./inline/StoryInlineModal";
import { STORY_CATEGORIES, UI_COPY } from "@/lib/i18n";
import type { Story, StoryCategory } from "@/lib/types";

const CATEGORY_COLORS: Record<
  StoryCategory,
  { badge: string; bar: string; pillActive: string }
> = {
  short_stories: {
    badge: "bg-[#EEF4FC] text-[#2B4C7E]",
    bar: "from-[#2B4C7E] to-[#4E7BC2]",
    pillActive: "border-[#2B4C7E] bg-[#2B4C7E] text-white",
  },
  emotional_writings: {
    badge: "bg-[#FCEEF2] text-[#9E3B52]",
    bar: "from-[#9E3B52] to-[#C85C75]",
    pillActive: "border-[#9E3B52] bg-[#9E3B52] text-white",
  },
  life_relationships: {
    badge: "bg-[#FFF1E6] text-[#C2592B]",
    bar: "from-[#C2592B] to-[#E08A48]",
    pillActive: "border-[#C2592B] bg-[#C2592B] text-white",
  },
  poetry_shayari: {
    badge: "bg-[#F5EEFA] text-[#7A3E8F]",
    bar: "from-[#7A3E8F] to-[#A65EBF]",
    pillActive: "border-[#7A3E8F] bg-[#7A3E8F] text-white",
  },
  reflections: {
    badge: "bg-[#EAF6F1] text-[#2E6F5E]",
    bar: "from-[#2E6F5E] to-[#4A9A84]",
    pillActive: "border-[#2E6F5E] bg-[#2E6F5E] text-white",
  },
};

export function StoriesClient({
  stories: initialStories,
  initialCategory,
}: {
  stories: Story[];
  initialCategory?: string;
}) {
  const { locale } = useLocale();
  const t = UI_COPY[locale].stories;

  const validCategory =
    initialCategory && initialCategory in STORY_CATEGORIES
      ? (initialCategory as StoryCategory)
      : "all";

  const [stories, setStories] = useState<Story[]>(initialStories);
  const [prevStories, setPrevStories] = useState<Story[]>(initialStories);
  const [category, setCategory] = useState<StoryCategory | "all">(validCategory);
  const [langFilter, setLangFilter] = useState<"all" | "en" | "hi">("all");
  const [query, setQuery] = useState("");

  if (initialStories !== prevStories) {
    setPrevStories(initialStories);
    setStories(initialStories);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (langFilter !== "all" && s.language !== langFilter) return false;
      if (q) {
        const hay = `${s.title} ${s.subtitle} ${s.excerpt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [stories, category, langFilter, query]);

  const categories = Object.keys(STORY_CATEGORIES) as StoryCategory[];

  return (
    <div className="cinematic-vignette py-10 text-[#1F1B18] sm:py-14 md:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DACB] pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] text-[#2B4C7E] uppercase">
              03 ·{" "}
              <EditableCopy
                copyKey="stories.eyebrow"
                fallbackEn={UI_COPY.en.stories.eyebrow}
                fallbackHi={UI_COPY.hi.stories.eyebrow}
                label="Reading Room Eyebrow"
              />
            </p>
            <h1 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-6xl">
              <EditableCopy
                copyKey="stories.title"
                fallbackEn={UI_COPY.en.stories.title}
                fallbackHi={UI_COPY.hi.stories.title}
                label="Reading Room Title"
              />
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-[#4E463F] sm:text-base">
              <EditableCopy
                copyKey="stories.subtitle"
                fallbackEn={UI_COPY.en.stories.subtitle}
                fallbackHi={UI_COPY.hi.stories.subtitle}
                label="Reading Room Subtitle"
                multiline
              />
            </p>
          </div>
          <StoryInlineEditorButton
            mode="create"
            onSaved={(saved) => setStories((prev) => [saved, ...prev])}
          />
        </div>

        <div className="mt-8 space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C2592B]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-full border border-[#DFD1BE] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1F1B18] placeholder-[#9B8F82] focus:border-[#C2592B] focus:outline-none"
              />
            </div>

            <div className="inline-flex self-start rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1 text-xs">
              {(
                [
                  { id: "all", label: t.allLanguages },
                  { id: "en", label: t.englishOnly },
                  { id: "hi", label: t.hindiOnly },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLangFilter(tab.id)}
                  className={`rounded-full px-4 py-1.5 transition ${
                    langFilter === tab.id
                      ? "bg-[#2B4C7E] font-semibold text-white shadow-sm"
                      : "text-[#4E463F] hover:text-[#1F1B18]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wider whitespace-nowrap uppercase transition ${
                category === "all"
                  ? "border-[#C2592B] bg-[#C2592B] text-white"
                  : "border-[#DFD1BE] bg-white text-[#4E463F] hover:border-[#C2592B]"
              }`}
            >
              {t.allCategories}
            </button>
            {categories.map((cat) => {
              const col = CATEGORY_COLORS[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wider whitespace-nowrap uppercase transition ${
                    category === cat
                      ? col.pillActive
                      : "border-[#DFD1BE] bg-white text-[#4E463F] hover:border-[#C2592B]"
                  }`}
                >
                  {STORY_CATEGORIES[cat][locale]}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-[#DFD1BE] bg-white p-12 text-center text-sm text-[#7A6F64]">
            {t.noResults}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((story) => {
              const col =
                CATEGORY_COLORS[story.category] ?? CATEGORY_COLORS.short_stories;
              return (
                <Link
                  key={story.id}
                  href={`/stories/${story.slug}`}
                  className="literary-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7 hover:-translate-y-1"
                >
                  <div
                    className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${col.bar}`}
                  />
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] uppercase">
                      <span className={`rounded-full px-3 py-0.5 ${col.badge}`}>
                        {STORY_CATEGORIES[story.category]?.[locale] ??
                          story.category}
                      </span>
                      <span className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-2.5 py-0.5 text-[10px] text-[#5C534A]">
                        {story.language === "hi" ? "हिंदी" : "English"}
                      </span>
                    </div>

                    <h2 className="mt-4 font-literary text-2xl leading-snug font-semibold text-[#1F1B18] transition group-hover:text-[#C2592B]">
                      {story.title}
                    </h2>
                    <p className="mt-1.5 text-xs italic text-[#9E3B52]">
                      {story.subtitle}
                    </p>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[#4E463F]">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E8DDCE] pt-4 text-xs text-[#7A6F64]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#B8862D]" />
                      {story.readingTimeMinutes} {t.minRead}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.14em] text-[#C2592B] uppercase">
                      <span>{t.readFull}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
