"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Plus, Trash2 } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { Reveal } from "./Reveal";
import {
  EditableBilingual,
  EditableCopy,
  EditableText,
} from "./inline/EditableText";
import { UI_COPY } from "@/lib/i18n";
import type { JourneyMilestone } from "@/lib/types";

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
    <div className="cinematic-vignette py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="border-b border-[#D4C5A5]/15 pb-12">
            <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
              <EditableCopy
                copyKey="journey.eyebrow"
                fallbackEn={UI_COPY.en.journey.eyebrow}
                fallbackHi={UI_COPY.hi.journey.eyebrow}
                label="Journey Eyebrow"
              />
            </p>
            <h1 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-6xl">
              <EditableCopy
                copyKey="journey.title"
                fallbackEn={UI_COPY.en.journey.title}
                fallbackHi={UI_COPY.hi.journey.title}
                label="Journey Page Title"
              />
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F1EBDD]/75 sm:text-base">
              <EditableCopy
                copyKey="journey.subtitle"
                fallbackEn={UI_COPY.en.journey.subtitle}
                fallbackHi={UI_COPY.hi.journey.subtitle}
                label="Journey Page Subtitle"
                multiline
              />
            </p>
          </div>
        </Reveal>

        <div className="relative mt-16 space-y-10 pl-8 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-px before:bg-gradient-to-b before:from-[#D4C5A5] before:via-[#D4C5A5]/35 before:to-transparent sm:pl-12">
          {milestones.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <div className="relative rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/35 p-7 sm:p-9">
                <span className="absolute top-8 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#D4C5A5] bg-[#151515] sm:-left-[41px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4C5A5]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs tracking-[0.22em] text-[#D4C5A5] uppercase">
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
                    <span className="rounded-full border border-[#D4C5A5]/25 bg-[#151515] px-3.5 py-1 text-xs text-[#F1EBDD]/80">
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
                        className="rounded-full border border-rose-400/30 p-1.5 text-rose-300 hover:bg-rose-950/40"
                        title="Remove milestone"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <h2 className="mt-3 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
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
                <p className="mt-3 text-sm leading-[1.9] text-[#F1EBDD]/80 sm:text-base">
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
                <p className="mt-4 inline-block rounded border border-[#D4C5A5]/20 bg-[#151515]/70 px-3 py-1 text-[11px] tracking-wider text-[#D4C5A5]">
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
            </Reveal>
          ))}

          {editMode && (
            <button
              type="button"
              onClick={handleAddMilestone}
              className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#D4C5A5]/45 px-5 py-2.5 text-xs tracking-wider text-[#D4C5A5] uppercase hover:bg-[#D4C5A5]/10"
            >
              <Plus className="h-4 w-4" />
              <span>Add Timeline Milestone</span>
            </button>
          )}
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            href="/books"
            className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
          >
            <BookOpen className="h-4 w-4" />
            <span>{t.hero.exploreBooks}</span>
          </Link>
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F1EBDD] uppercase transition hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
          >
            <span>{t.home.enterReadingRoom}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
