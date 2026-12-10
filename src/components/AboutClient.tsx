"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Feather } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { Reveal } from "./Reveal";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { SiteSettings } from "@/lib/types";

export function AboutClient({ settings }: { settings: SiteSettings }) {
  const { locale } = useLocale();
  const t = UI_COPY[locale];

  return (
    <div className="cinematic-vignette py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="border-b border-[#D4C5A5]/15 pb-12">
            <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
              {t.about.eyebrow}
            </p>
            <h1 className="mt-3 font-literary text-4xl text-[#F1EBDD] sm:text-6xl">
              {pickText(settings.authorName, locale)}
            </h1>
            <p className="mt-3 font-literary text-xl italic text-[#D4C5A5]">
              {t.about.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Portrait + Lead Quote */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#D4C5A5]/25 bg-[#292725] gold-glow">
              <div className="aspect-[4/5]">
                <img
                  src={settings.authorPhotoUrl || "/images/author-studio.jpg"}
                  alt={pickText(settings.authorName, locale)}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-[#D4C5A5]/15 bg-[#151515] p-5">
                <p className="font-literary text-lg italic text-[#D4C5A5]">
                  “{pickText(settings.heroQuote, locale)}”
                </p>
                <p className="mt-3 text-[11px] text-[#F1EBDD]/55">
                  {pickText(settings.authorPhotoCaption, locale)}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-10 lg:col-span-8">
            <Reveal>
              <p className="font-literary text-2xl leading-relaxed text-[#F1EBDD] sm:text-3xl">
                {pickText(settings.shortBio, locale)}
              </p>
            </Reveal>

            <div className="space-y-8 border-t border-[#D4C5A5]/15 pt-10">
              {settings.bioSections.map((section, idx) => (
                <Reveal key={section.id} delay={idx * 60}>
                  <article className="rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/30 p-7 sm:p-8">
                    <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] text-[#D4C5A5] uppercase">
                      <Feather className="h-3.5 w-3.5" />
                      <span>0{idx + 1}</span>
                    </div>
                    <h2 className="mt-2 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
                      {pickText(section.title, locale)}
                    </h2>
                    <p className="mt-3 text-sm leading-[1.9] text-[#F1EBDD]/80 sm:text-base">
                      {pickText(section.content, locale)}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/books"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
              >
                <BookOpen className="h-4 w-4" />
                <span>{t.hero.exploreBooks}</span>
              </Link>
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F1EBDD] uppercase transition hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
              >
                <span>{t.home.discoverJourney}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
