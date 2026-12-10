"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { Reveal } from "./Reveal";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { JourneyMilestone } from "@/lib/types";

export function JourneyClient({
  milestones,
}: {
  milestones: JourneyMilestone[];
}) {
  const { locale } = useLocale();
  const t = UI_COPY[locale];

  return (
    <div className="cinematic-vignette py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="border-b border-[#D4C5A5]/15 pb-12">
            <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
              {t.journey.eyebrow}
            </p>
            <h1 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-6xl">
              {t.journey.title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F1EBDD]/75 sm:text-base">
              {t.journey.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Cinematic Vertical Timeline */}
        <div className="relative mt-16 space-y-10 pl-8 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-px before:bg-gradient-to-b before:from-[#D4C5A5] before:via-[#D4C5A5]/35 before:to-transparent sm:pl-12">
          {milestones.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <div className="relative rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/35 p-7 sm:p-9">
                <span className="absolute top-8 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#D4C5A5] bg-[#151515] sm:-left-[41px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4C5A5]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs tracking-[0.22em] text-[#D4C5A5] uppercase">
                    {pickText(item.phase, locale)}
                  </span>
                  <span className="rounded-full border border-[#D4C5A5]/25 bg-[#151515] px-3.5 py-1 text-xs text-[#F1EBDD]/80">
                    {item.year}
                  </span>
                </div>

                <h2 className="mt-3 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
                  {pickText(item.title, locale)}
                </h2>
                <p className="mt-3 text-sm leading-[1.9] text-[#F1EBDD]/80 sm:text-base">
                  {pickText(item.description, locale)}
                </p>
                {pickText(item.highlight, locale) && (
                  <p className="mt-4 inline-block rounded border border-[#D4C5A5]/20 bg-[#151515]/70 px-3 py-1 text-[11px] tracking-wider text-[#D4C5A5]">
                    {pickText(item.highlight, locale)}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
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
