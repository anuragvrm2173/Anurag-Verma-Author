"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Building2,
  ExternalLink,
  Quote,
  ShoppingBag,
  X,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { BookCoverCard } from "./BookCoverCard";
import { NewsletterForm } from "./NewsletterForm";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { Book, Locale, ReaderReview, SiteSettings } from "@/lib/types";

export function BookDetailClient({
  book,
  settings,
  reviews,
}: {
  book: Book;
  settings: SiteSettings;
  reviews: ReaderReview[];
}) {
  const { locale } = useLocale();
  const t = UI_COPY[locale];

  const [editionLang, setEditionLang] = useState<Locale>(
    locale === "hi" && book.editions.hi.enabled ? "hi" : "en"
  );
  const [excerptOpen, setExcerptOpen] = useState(false);

  const edition =
    editionLang === "hi" && book.editions.hi.enabled
      ? book.editions.hi
      : book.editions.en;

  return (
    <div className="cinematic-vignette py-14 md:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/books"
          className="inline-flex items-center text-xs tracking-[0.18em] text-[#D4C5A5] uppercase hover:underline"
        >
          {t.book.backToBooks}
        </Link>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Interactive Front/Back Cover */}
          <div className="flex flex-col items-center lg:sticky lg:top-28 lg:col-span-5">
            <BookCoverCard
              edition={edition}
              authorName={pickText(settings.authorName, locale)}
              status={book.status}
              publisherName={book.publisherName}
              locale={locale}
              size="lg"
            />
          </div>

          {/* Right: Edition Switcher & Full Details */}
          <div className="space-y-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="rounded-full border border-[#D4C5A5]/40 bg-[#D4C5A5]/10 px-4 py-1.5 text-[11px] tracking-[0.2em] text-[#D4C5A5] uppercase">
                {book.status === "published"
                  ? t.home.publishedBadge
                  : t.home.comingSoonBadge}
              </span>

              <div className="inline-flex rounded-full border border-[#D4C5A5]/25 bg-[#292725]/70 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setEditionLang("en")}
                  className={`rounded-full px-4 py-1.5 transition ${
                    editionLang === "en"
                      ? "bg-[#D4C5A5] font-medium text-[#151515]"
                      : "text-[#F1EBDD]/75 hover:text-[#F1EBDD]"
                  }`}
                >
                  {t.book.englishEdition}
                </button>
                {book.editions.hi.enabled && (
                  <button
                    type="button"
                    onClick={() => setEditionLang("hi")}
                    className={`rounded-full px-4 py-1.5 transition ${
                      editionLang === "hi"
                        ? "bg-[#D4C5A5] font-medium text-[#151515]"
                        : "text-[#F1EBDD]/75 hover:text-[#F1EBDD]"
                    }`}
                  >
                    {t.book.hindiEdition}
                  </button>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] text-[#D4C5A5]/85 uppercase">
                {pickText(book.genre, locale)}
              </p>
              <h1 className="mt-2 font-literary text-4xl leading-tight text-[#F1EBDD] sm:text-5xl">
                {edition.title}
              </h1>
              <p className="mt-2 font-literary text-xl italic text-[#D4C5A5]">
                {edition.subtitle}
              </p>
            </div>

            <p className="text-base leading-[1.9] text-[#F1EBDD]/85">
              {edition.description}
            </p>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-5 rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-6 text-xs sm:grid-cols-3">
              <div>
                <p className="text-[#D4C5A5]/65 uppercase">
                  {t.book.genreLabel}
                </p>
                <p className="mt-1 text-sm text-[#F1EBDD]">
                  {pickText(book.genre, locale)}
                </p>
              </div>
              <div>
                <p className="text-[#D4C5A5]/65 uppercase">
                  {t.book.publisherLabel}
                </p>
                <p className="mt-1 text-sm text-[#F1EBDD]">
                  {book.publisherName}
                </p>
              </div>
              <div>
                <p className="text-[#D4C5A5]/65 uppercase">
                  {t.book.releaseLabel}
                </p>
                <p className="mt-1 text-sm text-[#F1EBDD]">
                  {edition.publicationDate}
                </p>
              </div>
              <div>
                <p className="text-[#D4C5A5]/65 uppercase">
                  {t.book.isbnLabel}
                </p>
                <p className="mt-1 text-sm text-[#F1EBDD]">{edition.isbn}</p>
              </div>
              <div>
                <p className="text-[#D4C5A5]/65 uppercase">
                  {t.book.pagesLabel}
                </p>
                <p className="mt-1 text-sm text-[#F1EBDD]">{edition.pages}</p>
              </div>
              <div>
                <p className="text-[#D4C5A5]/65 uppercase">
                  {t.book.formatLabel}
                </p>
                <p className="mt-1 text-sm text-[#F1EBDD]">{edition.format}</p>
              </div>
            </div>

            {/* Purchase Buttons or Coming Soon */}
            {book.status === "published" ? (
              <div className="flex flex-wrap items-center gap-3.5">
                {edition.amazonUrl && (
                  <a
                    href={edition.amazonUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{t.book.buyAmazon}</span>
                  </a>
                )}
                {edition.flipkartUrl && (
                  <a
                    href={edition.flipkartUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/45 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F1EBDD] uppercase transition hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                  >
                    <span>{t.book.buyFlipkart}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {edition.publisherUrl && (
                  <a
                    href={edition.publisherUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F1EBDD]/20 px-6 py-3.5 text-xs tracking-[0.16em] text-[#F1EBDD]/85 uppercase transition hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    <span>{t.book.buyPublisher}</span>
                  </a>
                )}
                {edition.sampleExcerpt && (
                  <button
                    type="button"
                    onClick={() => setExcerptOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/30 bg-[#292725] px-6 py-3.5 text-xs tracking-[0.16em] text-[#D4C5A5] uppercase transition hover:border-[#D4C5A5]"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>{t.book.previewExcerpt}</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4 rounded-2xl border border-[#D4C5A5]/25 bg-[#292725]/45 p-6">
                <p className="text-sm leading-relaxed text-[#D4C5A5]">
                  {t.book.comingSoonNote}
                </p>
                {edition.sampleExcerpt && (
                  <button
                    type="button"
                    onClick={() => setExcerptOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-5 py-2.5 text-xs tracking-[0.16em] text-[#D4C5A5] uppercase transition hover:bg-[#D4C5A5] hover:text-[#151515]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{t.book.previewExcerpt}</span>
                  </button>
                )}
                <NewsletterForm compact />
              </div>
            )}

            {/* Author's Note */}
            {edition.authorNote && (
              <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#191817] p-7">
                <p className="text-xs tracking-[0.22em] text-[#D4C5A5] uppercase">
                  {t.book.authorsNote}
                </p>
                <p className="mt-3 font-literary text-xl italic leading-relaxed text-[#F1EBDD]/90">
                  “{edition.authorNote}”
                </p>
              </div>
            )}

            {/* Book Reviews */}
            {reviews.length > 0 && (
              <div className="space-y-4 pt-4">
                <h2 className="font-literary text-2xl text-[#F1EBDD]">
                  {t.home.reviewsHeading}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-5"
                    >
                      <Quote className="h-4 w-4 text-[#D4C5A5]/60" />
                      <p className="mt-2 font-literary text-base italic text-[#F1EBDD]/85">
                        “{pickText(rev.quote, locale)}”
                      </p>
                      <p className="mt-3 text-xs text-[#D4C5A5]">
                        — {rev.readerName}, {rev.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Excerpt Modal */}
      {excerptOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setExcerptOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4C5A5]/30 bg-[#191817] p-7 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D4C5A5]/15 pb-4">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                  {t.book.previewExcerpt}
                </p>
                <h3 className="mt-1 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
                  {edition.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label={t.book.closePreview}
                onClick={() => setExcerptOpen(false)}
                className="rounded-full border border-[#D4C5A5]/25 p-2 text-[#F1EBDD]/75 hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 space-y-5 font-literary text-xl leading-[1.9] text-[#F1EBDD]/90">
              {edition.sampleExcerpt.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
