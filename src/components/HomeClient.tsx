"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  ExternalLink,
  Feather,
  Mail,
  Quote,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { BookCoverCard } from "./BookCoverCard";
import { NewsletterForm } from "./NewsletterForm";
import { Reveal } from "./Reveal";
import { pickText, STORY_CATEGORIES, UI_COPY } from "@/lib/i18n";
import type {
  Book,
  JourneyMilestone,
  Locale,
  ReaderReview,
  SiteSettings,
  Story,
} from "@/lib/types";

export function HomeClient({
  settings,
  books,
  stories,
  journey,
  reviews,
}: {
  settings: SiteSettings;
  books: Book[];
  stories: Story[];
  journey: JourneyMilestone[];
  reviews: ReaderReview[];
}) {
  const { locale } = useLocale();
  const t = UI_COPY[locale];

  const publishedBooks = books.filter((b) => b.status === "published");
  const featuredBook = publishedBooks[0] ?? books[0];
  const upcomingBooks = books.filter((b) => b.status === "coming_soon");

  const [featuredEditionLang, setFeaturedEditionLang] =
    useState<Locale>(locale);
  const [excerptOpen, setExcerptOpen] = useState(false);

  const activeEdition = featuredBook
    ? featuredEditionLang === "hi" && featuredBook.editions.hi.enabled
      ? featuredBook.editions.hi
      : featuredBook.editions.en
    : null;

  const previewStories = stories.slice(0, 4);

  return (
    <div className="cinematic-vignette">
      {/* SECTION 1 — CINEMATIC HERO BANNER */}
      <section className="relative overflow-hidden border-b border-[#D4C5A5]/15">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="animate-fade-up space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4C5A5]/25 bg-[#292725]/60 px-4 py-1.5 text-[11px] tracking-[0.26em] text-[#D4C5A5] uppercase">
              <Feather className="h-3.5 w-3.5" />
              <span>{pickText(settings.heroEyebrow, locale)}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-literary text-5xl leading-[1.03] font-medium tracking-[0.06em] text-[#F1EBDD] uppercase sm:text-6xl lg:text-7xl">
                {pickText(settings.authorName, locale)}
              </h1>
              <p className="font-literary text-2xl italic leading-snug text-[#D4C5A5] sm:text-3xl">
                {pickText(settings.heroTagline, locale)}
              </p>
              <p className="max-w-xl text-base leading-relaxed text-[#F1EBDD]/80 sm:text-lg">
                {pickText(settings.heroSubtitle, locale)}
              </p>
            </div>

            <blockquote className="max-w-xl border-l-2 border-[#D4C5A5]/50 pl-5 font-literary text-lg italic leading-relaxed text-[#F1EBDD]/85">
              “{pickText(settings.heroQuote, locale)}”
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/books"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D4C5A5] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
              >
                <span>{t.hero.exploreBooks}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/stories"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D4C5A5]/40 bg-[#292725]/50 px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F1EBDD] uppercase transition hover:border-[#D4C5A5] hover:bg-[#292725]"
              >
                <BookOpen className="h-4 w-4 text-[#D4C5A5]" />
                <span>{t.hero.readStories}</span>
              </Link>
              <Link
                href="/about"
                className="px-3 py-2 text-xs tracking-[0.16em] text-[#D4C5A5]/85 uppercase underline-offset-4 transition hover:text-[#D4C5A5] hover:underline"
              >
                {t.hero.aboutAuthor}
              </Link>
            </div>
          </div>

          {/* Author Studio / Portrait Visual */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-3 rounded-2xl border border-[#D4C5A5]/20" />
              <div className="relative overflow-hidden rounded-xl border border-[#D4C5A5]/30 bg-[#292725] gold-glow">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={settings.authorPhotoUrl || "/images/author-studio.jpg"}
                    alt={pickText(settings.authorName, locale)}
                    className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-[#D4C5A5]/15 bg-[#151515]/90 px-5 py-3.5">
                  <p className="text-[11px] tracking-wide text-[#D4C5A5]/80">
                    {pickText(settings.authorPhotoCaption, locale)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — A LITTLE ABOUT ME */}
      <section className="border-b border-[#D4C5A5]/10 bg-[#191817]/70 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 md:grid-cols-12 md:items-start">
              <div className="md:col-span-4">
                <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
                  {t.home.aboutEyebrow}
                </p>
                <h2 className="mt-3 font-literary text-3xl leading-tight text-[#F1EBDD] sm:text-4xl">
                  {t.home.aboutHeading}
                </h2>
                <div className="mt-5 h-px w-16 bg-[#D4C5A5]/50" />
              </div>

              <div className="space-y-6 md:col-span-8">
                <p className="text-base leading-[1.85] text-[#F1EBDD]/85 sm:text-lg">
                  {pickText(settings.shortBio, locale)}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#D4C5A5] uppercase transition hover:text-[#F1EBDD]"
                  >
                    <span>{t.home.readMyStory}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/journey"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/30 px-5 py-2.5 text-xs tracking-[0.16em] text-[#F1EBDD]/90 uppercase transition hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                  >
                    <span>{t.home.discoverJourney}</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3 — FEATURED PUBLISHED BOOK */}
      {featuredBook && activeEdition && (
        <section className="border-b border-[#D4C5A5]/10 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
                    {t.home.booksEyebrow}
                  </p>
                  <h2 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-5xl">
                    {t.home.booksHeading}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F1EBDD]/70 sm:text-base">
                    {t.home.booksLead}
                  </p>
                </div>
                <Link
                  href="/books"
                  className="inline-flex items-center gap-2 self-start text-xs font-semibold tracking-[0.18em] text-[#D4C5A5] uppercase hover:text-[#F1EBDD]"
                >
                  <span>{t.home.exploreAllBooks}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/40 p-6 sm:p-10 lg:p-14">
                <div className="grid items-center gap-12 lg:grid-cols-12">
                  {/* Cover Showcase */}
                  <div className="flex justify-center lg:col-span-5">
                    <BookCoverCard
                      edition={activeEdition}
                      authorName={pickText(settings.authorName, locale)}
                      status={featuredBook.status}
                      publisherName={featuredBook.publisherName}
                      locale={locale}
                      size="lg"
                    />
                  </div>

                  {/* Book Details & Edition Selector */}
                  <div className="space-y-6 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C5A5]/40 bg-[#D4C5A5]/10 px-3.5 py-1 text-[11px] tracking-[0.18em] text-[#D4C5A5] uppercase">
                        <Sparkles className="h-3 w-3" />
                        <span>
                          {featuredBook.status === "published"
                            ? t.home.publishedBadge
                            : t.home.comingSoonBadge}
                        </span>
                      </span>

                      {/* Edition Language Switch */}
                      <div className="inline-flex rounded-full border border-[#D4C5A5]/25 bg-[#151515]/80 p-1 text-xs">
                        <button
                          type="button"
                          onClick={() => setFeaturedEditionLang("en")}
                          className={`rounded-full px-3.5 py-1 transition ${
                            featuredEditionLang === "en"
                              ? "bg-[#D4C5A5] font-medium text-[#151515]"
                              : "text-[#F1EBDD]/75 hover:text-[#F1EBDD]"
                          }`}
                        >
                          {t.book.englishEdition}
                        </button>
                        {featuredBook.editions.hi.enabled && (
                          <button
                            type="button"
                            onClick={() => setFeaturedEditionLang("hi")}
                            className={`rounded-full px-3.5 py-1 transition ${
                              featuredEditionLang === "hi"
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
                      <p className="text-xs tracking-[0.18em] text-[#D4C5A5]/80 uppercase">
                        {pickText(featuredBook.genre, locale)}
                      </p>
                      <h3 className="mt-2 font-literary text-3xl leading-tight text-[#F1EBDD] sm:text-4xl lg:text-5xl">
                        {activeEdition.title}
                      </h3>
                      <p className="mt-2 font-literary text-lg italic text-[#D4C5A5] sm:text-xl">
                        {activeEdition.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-[1.85] text-[#F1EBDD]/85 sm:text-base">
                      {activeEdition.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 border-y border-[#D4C5A5]/15 py-4 text-xs sm:grid-cols-4">
                      <div>
                        <p className="text-[#D4C5A5]/65 uppercase">
                          {t.book.publisherLabel}
                        </p>
                        <p className="mt-1 text-[#F1EBDD]">
                          {featuredBook.publisherName}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#D4C5A5]/65 uppercase">
                          {t.book.releaseLabel}
                        </p>
                        <p className="mt-1 text-[#F1EBDD]">
                          {activeEdition.publicationDate}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#D4C5A5]/65 uppercase">
                          {t.book.isbnLabel}
                        </p>
                        <p className="mt-1 text-[#F1EBDD]">
                          {activeEdition.isbn}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#D4C5A5]/65 uppercase">
                          {t.book.formatLabel}
                        </p>
                        <p className="mt-1 text-[#F1EBDD]">
                          {activeEdition.format}
                        </p>
                      </div>
                    </div>

                    {/* Purchase & Preview Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {activeEdition.amazonUrl && (
                        <a
                          href={activeEdition.amazonUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>{t.book.buyAmazon}</span>
                        </a>
                      )}
                      {activeEdition.flipkartUrl && (
                        <a
                          href={activeEdition.flipkartUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/45 px-5 py-3 text-xs font-medium tracking-[0.15em] text-[#F1EBDD] uppercase transition hover:border-[#D4C5A5] hover:bg-[#D4C5A5]/10"
                        >
                          <span>{t.book.buyFlipkart}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {activeEdition.sampleExcerpt && (
                        <button
                          type="button"
                          onClick={() => setExcerptOpen(true)}
                          className="inline-flex items-center gap-2 rounded-full border border-[#F1EBDD]/20 px-5 py-3 text-xs tracking-[0.15em] text-[#D4C5A5] uppercase transition hover:border-[#D4C5A5]"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>{t.book.previewExcerpt}</span>
                        </button>
                      )}
                      <Link
                        href={`/books/${featuredBook.slug}`}
                        className="ml-auto inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-[#D4C5A5] uppercase hover:underline"
                      >
                        <span>{t.book.viewBookPage}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* SECTION 4 — TWO UPCOMING BOOKS */}
      {upcomingBooks.length > 0 && (
        <section className="border-b border-[#D4C5A5]/10 bg-[#191817]/60 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-12 text-center">
                <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
                  {t.home.upcomingEyebrow}
                </p>
                <h2 className="mt-2 font-literary text-3xl text-[#F1EBDD] sm:text-4xl">
                  {t.home.upcomingHeading}
                </h2>
              </div>
            </Reveal>

            <div className="grid gap-10 lg:grid-cols-2">
              {upcomingBooks.map((book, idx) => {
                const ed =
                  locale === "hi" && book.editions.hi.enabled
                    ? book.editions.hi
                    : book.editions.en;
                return (
                  <Reveal key={book.id} delay={idx * 120}>
                    <div className="flex h-full flex-col gap-8 rounded-2xl border border-[#D4C5A5]/15 bg-[#151515]/80 p-7 transition hover:border-[#D4C5A5]/35 sm:flex-row sm:items-center">
                      <div className="shrink-0">
                        <BookCoverCard
                          edition={ed}
                          authorName={pickText(settings.authorName, locale)}
                          status={book.status}
                          publisherName={book.publisherName}
                          locale={locale}
                          allowFlip={false}
                          size="sm"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between space-y-4">
                        <div>
                          <span className="inline-block rounded-full border border-[#D4C5A5]/30 bg-[#292725] px-3 py-1 text-[10px] tracking-[0.2em] text-[#D4C5A5] uppercase">
                            {t.home.comingSoonBadge} · {ed.publicationDate}
                          </span>
                          <h3 className="mt-3 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
                            {ed.title}
                          </h3>
                          <p className="mt-1.5 font-literary text-base italic text-[#D4C5A5]/90">
                            {ed.subtitle}
                          </p>
                          <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[#F1EBDD]/75">
                            {ed.description}
                          </p>
                        </div>
                        <Link
                          href={`/books/${book.slug}`}
                          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#D4C5A5] uppercase hover:text-[#F1EBDD]"
                        >
                          <span>{t.book.viewBookPage}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5 — STORIES & THOUGHTS (THE READING ROOM) */}
      <section className="border-b border-[#D4C5A5]/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
                  {t.home.readingRoomEyebrow}
                </p>
                <h2 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-5xl">
                  {t.home.readingRoomHeading}
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-[#F1EBDD]/70 sm:text-base">
                  {t.home.readingRoomLead}
                </p>
              </div>
              <Link
                href="/stories"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#D4C5A5] uppercase transition hover:bg-[#D4C5A5] hover:text-[#151515]"
              >
                <span>{t.home.enterReadingRoom}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {previewStories.map((story, idx) => (
              <Reveal key={story.id} delay={idx * 80}>
                <Link
                  href={`/stories/${story.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4C5A5]/40 hover:bg-[#292725]/60"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.16em] uppercase">
                      <span className="text-[#D4C5A5]">
                        {STORY_CATEGORIES[story.category]?.[locale] ??
                          story.category}
                      </span>
                      <span className="rounded-full border border-[#D4C5A5]/25 px-2.5 py-0.5 text-[10px] text-[#F1EBDD]/80">
                        {story.language === "hi" ? "हिंदी" : "English"}
                      </span>
                    </div>
                    <h3 className="mt-4 font-literary text-2xl leading-snug text-[#F1EBDD] transition group-hover:text-[#D4C5A5] sm:text-3xl">
                      {story.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F1EBDD]/75">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D4C5A5]/10 pt-4 text-xs text-[#F1EBDD]/60">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#D4C5A5]/70" />
                      {story.readingTimeMinutes} {t.stories.minRead}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tracking-[0.14em] text-[#D4C5A5] uppercase">
                      <span>{t.stories.readFull}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — READER REVIEWS & LITERARY DISPATCH */}
      <section className="border-b border-[#D4C5A5]/10 bg-[#191817]/70 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
                {t.home.reviewsEyebrow}
              </p>
              <h2 className="mt-2 font-literary text-3xl text-[#F1EBDD] sm:text-4xl">
                {t.home.reviewsHeading}
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.slice(0, 3).map((rev, idx) => (
              <Reveal key={rev.id} delay={idx * 90}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D4C5A5]/15 bg-[#151515]/80 p-7">
                  <div>
                    <Quote className="h-6 w-6 text-[#D4C5A5]/50" />
                    <p className="mt-4 font-literary text-lg italic leading-relaxed text-[#F1EBDD]/90">
                      “{pickText(rev.quote, locale)}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#D4C5A5]/10 pt-4 text-xs">
                    <p className="font-semibold tracking-wider text-[#D4C5A5] uppercase">
                      {rev.readerName}
                    </p>
                    <p className="mt-0.5 text-[#F1EBDD]/55">
                      {rev.location} · {rev.bookTitle}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Newsletter Card */}
          <Reveal delay={150}>
            <div className="mt-14 rounded-2xl border border-[#D4C5A5]/25 bg-gradient-to-br from-[#292725]/80 to-[#151515] p-8 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <p className="text-xs tracking-[0.24em] text-[#D4C5A5] uppercase">
                    {t.home.newsletterEyebrow}
                  </p>
                  <h3 className="mt-2 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
                    {t.home.newsletterHeading}
                  </h3>
                  <p className="mt-2 text-sm text-[#F1EBDD]/70">
                    {t.home.newsletterLead}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <NewsletterForm />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7 — MY JOURNEY TIMELINE PREVIEW */}
      <section className="border-b border-[#D4C5A5]/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
                  {t.home.journeyEyebrow}
                </p>
                <h2 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-5xl">
                  {t.home.journeyHeading}
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-[#F1EBDD]/70 sm:text-base">
                  {t.home.journeyLead}
                </p>
              </div>
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#D4C5A5] uppercase hover:text-[#F1EBDD]"
              >
                <span>{t.home.discoverJourney}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {journey.slice(0, 6).map((step, idx) => (
              <Reveal key={step.id} delay={idx * 70}>
                <div className="relative h-full rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/30 p-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="tracking-[0.2em] text-[#D4C5A5] uppercase">
                      {pickText(step.phase, locale)}
                    </span>
                    <span className="rounded bg-[#151515] px-2.5 py-0.5 text-[11px] text-[#F1EBDD]/70">
                      {step.year}
                    </span>
                  </div>
                  <h3 className="mt-4 font-literary text-2xl text-[#F1EBDD]">
                    {pickText(step.title, locale)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F1EBDD]/75">
                    {pickText(step.description, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 & 9 — PUBLISHER & CONTACT */}
      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Publisher Card */}
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/40 p-8 sm:p-10">
              <div>
                <div className="flex items-center gap-3 text-xs tracking-[0.24em] text-[#D4C5A5] uppercase">
                  <Building2 className="h-4 w-4" />
                  <span>{t.home.publisherEyebrow}</span>
                </div>
                <h3 className="mt-4 font-literary text-3xl text-[#F1EBDD]">
                  {pickText(settings.publisherName, locale)}
                </h3>
                <p className="mt-1 font-literary text-base italic text-[#D4C5A5]">
                  {pickText(settings.publisherTagline, locale)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#F1EBDD]/75">
                  {pickText(settings.publisherDescription, locale)}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/publisher"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#D4C5A5] uppercase transition hover:bg-[#D4C5A5] hover:text-[#151515]"
                >
                  <span>{t.home.visitPublisher}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Contact Card */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D4C5A5]/20 bg-gradient-to-br from-[#292725]/50 to-[#151515] p-8 sm:p-10">
              <div>
                <div className="flex items-center gap-3 text-xs tracking-[0.24em] text-[#D4C5A5] uppercase">
                  <Mail className="h-4 w-4" />
                  <span>{t.home.contactEyebrow}</span>
                </div>
                <h3 className="mt-4 font-literary text-3xl text-[#F1EBDD]">
                  {t.home.contactHeading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F1EBDD]/75">
                  {t.home.contactLead}
                </p>
                <div className="mt-6 grid grid-cols-1 gap-2.5 text-xs text-[#F1EBDD]/80 sm:grid-cols-3">
                  <div className="rounded-lg border border-[#D4C5A5]/15 bg-[#151515]/70 px-3.5 py-2.5">
                    {t.contact.enquiryTypes.book}
                  </div>
                  <div className="rounded-lg border border-[#D4C5A5]/15 bg-[#151515]/70 px-3.5 py-2.5">
                    {t.contact.enquiryTypes.collaboration}
                  </div>
                  <div className="rounded-lg border border-[#D4C5A5]/15 bg-[#151515]/70 px-3.5 py-2.5">
                    {t.contact.enquiryTypes.publisher_media}
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
                >
                  <span>{t.home.sendEnquiry}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="text-xs text-[#D4C5A5]/80">
                  {settings.contactEmail}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SAMPLE EXCERPT MODAL */}
      {excerptOpen && activeEdition && (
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
                <h4 className="mt-1 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
                  {activeEdition.title}
                </h4>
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
              {activeEdition.sampleExcerpt.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {activeEdition.authorNote && (
              <div className="mt-8 rounded-xl border border-[#D4C5A5]/20 bg-[#151515]/80 p-5">
                <p className="text-[10px] tracking-[0.2em] text-[#D4C5A5] uppercase">
                  {t.book.authorsNote}
                </p>
                <p className="mt-2 font-literary text-base italic text-[#F1EBDD]/80">
                  “{activeEdition.authorNote}”
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
