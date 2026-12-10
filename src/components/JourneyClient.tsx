"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Plus, Trash2 } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import {
  EditableBilingual,
  EditableCopy,
  EditableText,
} from "./inline/EditableText";
import { UI_COPY } from "@/lib/i18n";
import type { JourneyMilestone } from "@/lib/types";

const STEP_PALETTE = [
  {
    pill: "bg-[#FFF1E6] text-[#C2592B]",
    dot: "border-[#C2592B] bg-[#FFF1E6]",
    inner: "bg-[#C2592B]",
    highlight: "border-[#E8D7C3] bg-[#FFF8EE] text-[#C2592B]",
  },
  {
    pill: "bg-[#EEF4FC] text-[#2B4C7E]",
    dot: "border-[#2B4C7E] bg-[#EEF4FC]",
    inner: "bg-[#2B4C7E]",
    highlight: "border-[#D4DFEE] bg-[#EEF4FC] text-[#2B4C7E]",
  },
  {
    pill: "bg-[#EAF6F1] text-[#2E6F5E]",
    dot: "border-[#2E6F5E] bg-[#EAF6F1]",
    inner: "bg-[#2E6F5E]",
    highlight: "border-[#CCE4DB] bg-[#EAF6F1] text-[#2E6F5E]",
  },
  {
    pill: "bg-[#FCEEF2] text-[#9E3B52]",
    dot: "border-[#9E3B52] bg-[#FCEEF2]",
    inner: "bg-[#9E3B52]",
    highlight: "border-[#EDD1DA] bg-[#FCEEF2] text-[#9E3B52]",
  },
];

export function JourneyClient({
  milestones: initialMilestones,
}: {
  milestones: JourneyMilestone[];
}) {
  const { locale } = useLocale();
  const { editMode, saveJourney, deleteJourney } = useAdminEdit();
  const t = UI_COPY[locale];

  const [milestones, setMilestones] =
    useState<JourneyMilestone[]>(initialMilestones);
  const [prevMilestones, setPrevMilestones] =
    useState<JourneyMilestone[]>(initialMilestones);

  if (initialMilestones !== prevMilestones) {
    setPrevMilestones(initialMilestones);
    setMilestones(initialMilestones);
  }

  async function handleAddMilestone() {
    const created = await saveJourney({
      id: "",
      year: "2027",
      phase: { en: "New Chapter", hi: "नया अध्याय" },
      title: { en: "New Literary Milestone", hi: "नया साहित्यिक पड़ाव" },
      description: {
        en: "Click to describe this milestone in your writing journey.",
        hi: "अपनी लेखन यात्रा के इस पड़ाव का विवरण लिखें।",
      },
      highlight: { en: "Highlight", hi: "मुख्य बिंदु" },
      sortOrder: milestones.length + 1,
    });
    if (created) {
      setMilestones((prev) => [...prev, created]);
    }
  }

  async function handleDelete(id: string) {
    if (await deleteJourney(id)) {
      setMilestones((prev) => prev.filter((m) => m.id !== id));
    }
  }

  return (
    <div className="cinematic-vignette py-14 text-[#1F1B18] md:py-22">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#E5DACB] pb-12">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#2E6F5E] uppercase">
            <EditableCopy
              copyKey="journey.eyebrow"
              fallbackEn={UI_COPY.en.journey.eyebrow}
              fallbackHi={UI_COPY.hi.journey.eyebrow}
              label="Journey Eyebrow"
            />
          </p>
          <h1 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-6xl">
            <EditableCopy
              copyKey="journey.title"
              fallbackEn={UI_COPY.en.journey.title}
              fallbackHi={UI_COPY.hi.journey.title}
              label="Journey Page Title"
            />
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4E463F] sm:text-base">
            <EditableCopy
              copyKey="journey.subtitle"
              fallbackEn={UI_COPY.en.journey.subtitle}
              fallbackHi={UI_COPY.hi.journey.subtitle}
              label="Journey Page Subtitle"
              multiline
            />
          </p>
        </div>

        <div className="relative mt-12 space-y-8 pl-8 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[2px] before:bg-gradient-to-b before:from-[#C2592B] before:via-[#2B4C7E] before:to-[#2E6F5E] sm:mt-16 sm:space-y-10 sm:pl-12 sm:before:left-[19px]">
          {milestones.map((item, idx) => {
            const p = STEP_PALETTE[idx % STEP_PALETTE.length];
            return (
              <div
                key={item.id}
                className="literary-card relative rounded-2xl p-5 sm:p-9"
              >
                <span
                  className={`absolute top-7 -left-[28px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:top-8 sm:-left-[36px] ${p.dot}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${p.inner}`} />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold tracking-[0.18em] uppercase ${p.pill}`}
                  >
                    <EditableBilingual
                      value={item.phase}
                      label="Phase"
                      onSave={async (next) => {
                        const saved = await saveJourney({
                          ...item,
                          phase: next,
                        });
                        if (saved) {
                          setMilestones((prev) =>
                            prev.map((m) => (m.id === saved.id ? saved : m))
                          );
                        }
                      }}
                    />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-[#DFD1BE] bg-[#F4ECE0] px-3.5 py-1 text-xs font-semibold text-[#4E463F]">
                      <EditableText
                        value={item.year}
                        label="Year"
                        onSave={async (next) => {
                          const saved = await saveJourney({
                            ...item,
                            year: next,
                          });
                          if (saved) {
                            setMilestones((prev) =>
                              prev.map((m) => (m.id === saved.id ? saved : m))
                            );
                          }
                        }}
                      />
                    </span>
                    {editMode && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="rounded-full border border-rose-300 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                        title="Remove milestone"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <h2 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                  <EditableBilingual
                    value={item.title}
                    label="Milestone Title"
                    onSave={async (next) => {
                      const saved = await saveJourney({
                        ...item,
                        title: next,
                      });
                      if (saved) {
                        setMilestones((prev) =>
                          prev.map((m) => (m.id === saved.id ? saved : m))
                        );
                      }
                    }}
                  />
                </h2>
                <p className="mt-3 text-sm leading-[1.9] text-[#4E463F] sm:text-base">
                  <EditableBilingual
                    value={item.description}
                    label="Milestone Description"
                    multiline
                    onSave={async (next) => {
                      const saved = await saveJourney({
                        ...item,
                        description: next,
                      });
                      if (saved) {
                        setMilestones((prev) =>
                          prev.map((m) => (m.id === saved.id ? saved : m))
                        );
                      }
                    }}
                  />
                </p>
                <p
                  className={`mt-4 inline-block rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-wider ${p.highlight}`}
                >
                  <EditableBilingual
                    value={item.highlight}
                    label="Milestone Highlight"
                    onSave={async (next) => {
                      const saved = await saveJourney({
                        ...item,
                        highlight: next,
                      });
                      if (saved) {
                        setMilestones((prev) =>
                          prev.map((m) => (m.id === saved.id ? saved : m))
                        );
                      }
                    }}
                  />
                </p>
              </div>
            );
          })}

          {editMode && (
            <button
              type="button"
              onClick={handleAddMilestone}
              className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#C2592B]/50 bg-[#FFF6EE] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#C2592B] uppercase hover:bg-[#FFF1E6]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Timeline Milestone</span>
            </button>
          )}
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            href="/books"
            className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
          >
            <BookOpen className="h-4 w-4" />
            <span>{t.hero.exploreBooks}</span>
          </Link>
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
          >
            <span>{t.home.enterReadingRoom}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
