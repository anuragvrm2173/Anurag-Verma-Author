"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { Reveal } from "./Reveal";
import { EditableCopy } from "./inline/EditableText";
import { StoryInlineEditorButton } from "./inline/StoryInlineModal";
import { STORY_CATEGORIES, UI_COPY } from "@/lib/i18n";
import type { Story, StoryCategory } from "@/lib/types";

export function StoriesClient({ stories: initialStories }: { stories: Story[] }) {
  const { locale } = useLocale();
  const t = UI_COPY[locale].stories;

  const [stories, setStories] = useState<Story[]>(initialStories);
  const [prevStories, setPrevStories] = useState<Story[]>(initialStories);
  const [category, setCategory] = useState<StoryCategory | "all">("all");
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
    <div className="cinematic-vignette py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#D4C5A5]/15 pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
                03 ·{" "}
                <EditableCopy
                  copyKey="stories.eyebrow"
                  fallbackEn={UI_COPY.en.stories.eyebrow}
                  fallbackHi={UI_COPY.hi.stories.eyebrow}
                  label="Reading Room Eyebrow"
                />
              </p>
              <h1 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-6xl">
                <EditableCopy
                  copyKey="stories.title"
                  fallbackEn={UI_COPY.en.stories.title}
                  fallbackHi={UI_COPY.hi.stories.title}
                  label="Reading Room Title"
                />
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-[#F1EBDD]/75 sm:text-base">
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
        </Reveal>

        <div className="mt-8 space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4C5A5]/60" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-full border border-[#D4C5A5]/25 bg-[#292725]/60 py-2.5 pr-4 pl-10 text-sm text-[#F1EBDD] placeholder-[#F1EBDD]/40 focus:border-[#D4C5A5] focus:outline-none"
              />
            </div>

            <div className="inline-flex self-start rounded-full border border-[#D4C5A5]/25 bg-[#292725]/60 p-1 text-xs">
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
                      ? "bg-[#D4C5A5] font-medium text-[#151515]"
                      : "text-[#F1EBDD]/75 hover:text-[#F1EBDD]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`rounded-full border px-4 py-1.5 text-xs tracking-wider uppercase transition ${
                category === "all"
                  ? "border-[#D4C5A5] bg-[#D4C5A5]/15 text-[#D4C5A5]"
                  : "border-[#D4C5A5]/20 text-[#F1EBDD]/70 hover:border-[#D4C5A5]/50"
              }`}
            >
              {t.allCategories}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs tracking-wider uppercase transition ${
                  category === cat
                    ? "border-[#D4C5A5] bg-[#D4C5A5]/15 text-[#D4C5A5]"
                    : "border-[#D4C5A5]/20 text-[#F1EBDD]/70 hover:border-[#D4C5A5]/50"
                }`}
              >
                {STORY_CATEGORIES[cat][locale]}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/30 p-12 text-center text-sm text-[#F1EBDD]/70">
            {t.noResults}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((story, idx) => (
              <Reveal key={story.id} delay={idx * 60}>
                <Link
                  href={`/stories/${story.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4C5A5]/45 hover:bg-[#292725]/60"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] tracking-[0.15em] uppercase">
                      <span className="text-[#D4C5A5]">
                        {STORY_CATEGORIES[story.category]?.[locale] ??
                          story.category}
                      </span>
                      <span className="rounded-full border border-[#D4C5A5]/25 px-2.5 py-0.5 text-[10px] text-[#F1EBDD]/80">
                        {story.language === "hi" ? "हिंदी" : "English"}
                      </span>
                    </div>

                    <h2 className="mt-4 font-literary text-2xl leading-snug text-[#F1EBDD] transition group-hover:text-[#D4C5A5]">
                      {story.title}
                    </h2>
                    <p className="mt-1.5 text-xs italic text-[#D4C5A5]/75">
                      {story.subtitle}
                    </p>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[#F1EBDD]/75">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D4C5A5]/10 pt-4 text-xs text-[#F1EBDD]/60">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#D4C5A5]/70" />
                      {story.readingTimeMinutes} {t.minRead}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tracking-[0.14em] text-[#D4C5A5] uppercase">
                      <span>{t.readFull}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
