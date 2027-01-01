"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Feather,
  Sparkles,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { QuoteCardButton } from "./QuoteCardModal";
import { pickText } from "@/lib/i18n";
import type {
  BehindPagesCategory,
  BookDevelopmentStage,
  SiteSettings,
} from "@/lib/types";

const CATEGORY_LABELS: Record<
  BehindPagesCategory,
  { en: string; hi: string; color: string }
> = {
  announcement: {
    en: "Book Announcement",
    hi: "पुस्तक घोषणा",
    color: "text-[#C2592B] bg-[#FFF1E6]",
  },
  writing_progress: {
    en: "Writing Progress",
    hi: "लेखन प्रगति",
    color: "text-[#2B4C7E] bg-[#EEF4FC]",
  },
  about_book: {
    en: "About the Book",
    hi: "पुस्तक परिचय",
    color: "text-[#2E6F5E] bg-[#EAF6F1]",
  },
  author_note: {
    en: "Author Note",
    hi: "लेखक नोट",
    color: "text-[#9E3B52] bg-[#FCEEF2]",
  },
  sneak_peek: {
    en: "First Sneak Peek",
    hi: "पहली झलक",
    color: "text-[#7A3E8F] bg-[#F5EEFA]",
  },
  behind_the_pages: {
    en: "Behind the Pages",
    hi: "पन्नों के पीछे",
    color: "text-[#C2592B] bg-[#FFF1E6]",
  },
  chapter_revisited: {
    en: "A Chapter Revisited",
    hi: "अध्याय पुनरीक्षण",
    color: "text-[#2B4C7E] bg-[#EEF4FC]",
  },
  manuscript_words: {
    en: "Words from Manuscript",
    hi: "पांडुलिपि के शब्द",
    color: "text-[#7A3E8F] bg-[#F5EEFA]",
  },
  story_behind_story: {
    en: "Story Behind the Story",
    hi: "कहानी के पीछे की कहानी",
    color: "text-[#9E3B52] bg-[#FCEEF2]",
  },
  cover_reveal: {
    en: "Cover Reveal",
    hi: "आवरण झलक",
    color: "text-[#C2592B] bg-[#FFF1E6]",
  },
  publishing_diary: {
    en: "Publishing Diary",
    hi: "प्रकाशन डायरी",
    color: "text-[#2E6F5E] bg-[#EAF6F1]",
  },
};

export function BehindThePagesSection({
  settings: initialSettings,
  compact = false,
}: {
  settings: SiteSettings;
  compact?: boolean;
}) {
  const { locale } = useLocale();
  const { settings, editMode, saveSettings } = useAdminEdit();
  const activeSettings = settings || initialSettings;

  const stages = [...(activeSettings.missingChaptersStages ?? [])].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
  const updates = useMemo(
    () => activeSettings.lettersBetweenPages ?? [],
    [activeSettings.lettersBetweenPages]
  );

  const [catFilter, setCatFilter] = useState<string>("all");

  const availableCategories = useMemo(() => {
    const seen = new Set<BehindPagesCategory>();
    for (const u of updates) seen.add(u.category);
    return Array.from(seen);
  }, [updates]);

  const filteredUpdates = useMemo(() => {
    if (catFilter === "all") return updates;
    return updates.filter((u) => u.category === catFilter);
  }, [updates, catFilter]);

  async function updateStageStatus(
    stageId: string,
    nextStatus: BookDevelopmentStage["status"]
  ) {
    const updatedStages = stages.map((st) =>
      st.id === stageId ? { ...st, status: nextStatus } : st
    );
    await saveSettings({
      ...activeSettings,
      missingChaptersStages: updatedStages,
    });
  }

  const completedCount = stages.filter((s) => s.status === "completed").length;

  if (compact) {
    const latest = updates[0];
    return (
      <div className="rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-7 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
              {locale === "hi"
                ? "The Missing Chapters · पन्नों के पीछे"
                : "The Missing Chapters · Behind the Pages"}
            </p>
            <h3 className="font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
              {locale === "hi"
                ? "किताब के बनने का सफ़र और अनकहे पन्ने"
                : "Letters Between the Pages"}
            </h3>
            <p className="text-sm leading-relaxed text-[#4E463F]">
              {locale === "hi"
                ? "सिर्फ़ प्रकाशन का इंतज़ार नहीं—लेखन की प्रगति, पांडुलिपि की झलकियाँ, लेखक के नोट्स और किताब के आकार लेने की यात्रा से जुड़ें।"
                : "Follow how The Missing Chapters is coming to life—from manuscript drafting and revision notes to first sneak peeks and publishing updates."}
            </p>

            {/* Mini Progress Tracker Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {stages.map((st) => (
                <span
                  key={st.id}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
                    st.status === "completed"
                      ? "border-[#2E6F5E]/30 bg-[#EAF6F1] text-[#2E6F5E]"
                      : st.status === "in_progress"
                      ? "border-[#C2592B]/35 bg-[#FFF1E6] text-[#C2592B]"
                      : "border-[#DFD1BE] bg-[#FBF7F0] text-[#7A6F64]"
                  }`}
                >
                  {st.status === "completed" ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : st.status === "in_progress" ? (
                    <Clock className="h-3 w-3" />
                  ) : (
                    <Circle className="h-2.5 w-2.5" />
                  )}
                  <span>{pickText(st.stage, locale)}</span>
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/behind-the-pages"
                className="inline-flex items-center gap-2 rounded-full border border-[#C2592B] bg-[#C2592B] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#FFFDF9] uppercase transition hover:bg-[#a94920]"
              >
                <span>
                  {locale === "hi"
                    ? "पन्नों के पीछे का सफ़र पढ़ें"
                    : "Explore Behind the Pages"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {latest && (
            <div className="rounded-2xl border border-[#DFD1BE] bg-[#FBF7F0] p-6 lg:col-span-6">
              <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.18em] uppercase">
                <span className="text-[#C2592B]">
                  {CATEGORY_LABELS[latest.category]?.[locale] ?? latest.category}
                </span>
                <span className="text-[#7A6F64]">{latest.date}</span>
              </div>
              <h4 className="mt-2 font-literary text-2xl font-semibold text-[#1F1B18]">
                {pickText(latest.title, locale)}
              </h4>
              <p className="mt-2.5 line-clamp-4 whitespace-pre-line text-sm leading-relaxed text-[#4E463F]">
                {pickText(latest.body, locale)}
              </p>
              {latest.excerptQuote && (
                <blockquote className="mt-4 border-l-2 border-[#C2592B] pl-3.5 font-literary text-base italic text-[#1F1B18]">
                  “{pickText(latest.excerptQuote, locale)}”
                </blockquote>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <section
      id="behind-the-pages"
      className="mt-16 space-y-12 border-t border-[#DFD1BE] pt-14"
    >
      {/* Part 1 — Book Development Progress Tracker */}
      <div className="rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 shadow-xs sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DACB] pb-6 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
              <Feather className="h-3.5 w-3.5" />
              <span>
                {locale === "hi"
                  ? "The Missing Chapters · पुस्तक निर्माण यात्रा"
                  : "The Missing Chapters · Book Development Tracker"}
              </span>
            </p>
            <h2 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
              {locale === "hi" ? "पन्नों के पीछे का सफ़र" : "Behind the Pages"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4E463F]">
              {locale === "hi"
                ? "यह किताब किस चरण में है—लेखन, संपादन, 6×9 लेआउट, आवरण डिज़ाइन से लेकर प्रकाशन तक की प्रामाणिक स्थिति।"
                : "Follow the authentic stage-by-stage progress of the manuscript—from chapter drafting and revision to interior formatting and release."}
            </p>
          </div>
          <div className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-2 text-xs font-semibold text-[#1F1B18]">
            {locale === "hi"
              ? `${completedCount} / ${stages.length} चरण पूर्ण`
              : `${completedCount} of ${stages.length} Stages Completed`}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stages.map((st, idx) => {
            const isCompleted = st.status === "completed";
            const isInProgress = st.status === "in_progress";
            return (
              <div
                key={st.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                  isCompleted
                    ? "border-[#2E6F5E]/35 bg-[#EAF6F1]/55"
                    : isInProgress
                    ? "border-[#C2592B]/45 bg-[#FFF6EB]"
                    : "border-[#DFD1BE] bg-[#FBF7F0]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider uppercase">
                    <span className="text-[#7A6F64]">0{idx + 1}</span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 ${
                        isCompleted
                          ? "bg-[#2E6F5E] text-white"
                          : isInProgress
                          ? "bg-[#C2592B] text-white"
                          : "bg-[#E5DACB] text-[#4E463F]"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : isInProgress ? (
                        <Clock className="h-3 w-3" />
                      ) : (
                        <Circle className="h-2.5 w-2.5" />
                      )}
                      <span>
                        {isCompleted
                          ? locale === "hi"
                            ? "पूर्ण"
                            : "Completed"
                          : isInProgress
                          ? locale === "hi"
                            ? "प्रगति पर"
                            : "In Progress"
                          : locale === "hi"
                          ? "आगामी"
                          : "Upcoming"}
                      </span>
                    </span>
                  </div>
                  <h3 className="mt-3 font-literary text-xl font-semibold text-[#1F1B18]">
                    {pickText(st.stage, locale)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E463F]">
                    {pickText(st.detail, locale)}
                  </p>
                </div>

                {editMode && (
                  <select
                    aria-label={`Update status for ${st.stage.en}`}
                    value={st.status}
                    onChange={(e) =>
                      updateStageStatus(
                        st.id,
                        e.target.value as BookDevelopmentStage["status"]
                      )
                    }
                    className="mt-3 w-full rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#1F1B18]"
                  >
                    <option value="completed">Completed</option>
                    <option value="in_progress">In Progress</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-[11px] text-[#7A6F64]">
          {locale === "hi"
            ? "नोट: ऊपर दिए गए चरण लेखक द्वारा प्रत्यक्ष रूप से अपडेट किए जाते हैं; अंतिम प्रकाशन तिथि निश्चित होने तक पुस्तक 'शीघ्र प्रकाश्य' श्रेणी में रहेगी।"
            : "Note: Milestones reflect current editorial status updated directly by the author. Availability remains Coming Soon until final printing is scheduled."}
        </p>
      </div>

      {/* Part 2 — Letters Between the Pages & Book Updates */}
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#9E3B52] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {locale === "hi"
                  ? "लेखक की डायरी एवं पांडुलिपि अपडेट्स"
                  : "Author Journal & Manuscript Updates"}
              </span>
            </p>
            <h2 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
              {locale === "hi"
                ? "Letters Between the Pages — पन्नों के बीच के ख़त"
                : "Letters Between the Pages"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4E463F]">
              {locale === "hi"
                ? "कुछ बातें किताब में लिखी जाती हैं, और कुछ किताब के सफ़र में—छोटे लेखक नोट्स, अंश और लेखन के अनुभव।"
                : "Some words belong inside a book, and others are born along the way—author notes, manuscript reflections, and first sneak peeks."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCatFilter("all")}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                catFilter === "all"
                  ? "border-[#1F1B18] bg-[#1F1B18] text-[#FFFDF9]"
                  : "border-[#DFD1BE] bg-[#FFFDF9] text-[#4E463F] hover:border-[#C2592B]"
              }`}
            >
              {locale === "hi" ? "सभी अपडेट्स" : "All Updates"}
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  catFilter === cat
                    ? "border-[#1F1B18] bg-[#1F1B18] text-[#FFFDF9]"
                    : "border-[#DFD1BE] bg-[#FFFDF9] text-[#4E463F] hover:border-[#C2592B]"
                }`}
              >
                {CATEGORY_LABELS[cat]?.[locale] ?? cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredUpdates.map((item) => {
            const catMeta = CATEGORY_LABELS[item.category] ?? {
              en: item.category,
              hi: item.category,
              color: "text-[#C2592B] bg-[#FFF1E6]",
            };
            const quoteText = item.excerptQuote
              ? pickText(item.excerptQuote, locale)
              : pickText(item.title, locale);

            return (
              <article
                key={item.id}
                className="literary-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
                    <span className={`rounded-full px-3 py-0.5 ${catMeta.color}`}>
                      {locale === "hi" ? catMeta.hi : catMeta.en}
                    </span>
                    <span className="text-[#7A6F64]">{item.date}</span>
                  </div>

                  <h3 className="mt-4 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-[1.7rem]">
                    {pickText(item.title, locale)}
                  </h3>

                  <div className="mt-3 space-y-3 whitespace-pre-line text-sm leading-[1.85] text-[#4E463F]">
                    {pickText(item.body, locale)}
                  </div>

                  {item.excerptQuote && (
                    <blockquote className="mt-5 border-l-2 border-[#C2592B] pl-4 font-literary text-base italic text-[#1F1B18]">
                      “{pickText(item.excerptQuote, locale)}”
                    </blockquote>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DACB] pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#7A6F64]">
                    <BookOpen className="h-3.5 w-3.5 text-[#C2592B]" />
                    <span>
                      {locale === "hi" ? "— अनुराग वर्मा" : "— Anurag Verma"}
                    </span>
                  </span>
                  <QuoteCardButton
                    defaultQuote={quoteText}
                    sourceTitle="The Missing Chapters — Behind the Pages"
                    authorName={pickText(activeSettings.authorName, locale)}
                    compact
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
