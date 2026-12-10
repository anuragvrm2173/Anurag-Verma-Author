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
import { useAdminEdit } from "./AdminEditProvider";
import { BookCoverCard } from "./BookCoverCard";
import { NewsletterForm } from "./NewsletterForm";
import { Reveal } from "./Reveal";
import {
  EditableBilingual,
  EditableCopy,
  EditableText,
} from "./inline/EditableText";
import { AuthorPortraitWithAlbum } from "./AuthorAlbumModal";
import { BookInlineEditorButton } from "./inline/BookInlineModal";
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
  settings: initialSettings,
  books: initialBooks,
  stories,
  journey: initialJourney,
  reviews: initialReviews,
}: {
  settings: SiteSettings;
  books: Book[];
  stories: Story[];
  journey: JourneyMilestone[];
  reviews: ReaderReview[];
}) {
  const { locale } = useLocale();
  const { settings, saveSettings, saveJourney, saveReview } = useAdminEdit();
  const activeSettings = settings || initialSettings;
  const t = UI_COPY[locale];
  const tEn = UI_COPY.en;
  const tHi = UI_COPY.hi;

  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [journey, setJourney] = useState<JourneyMilestone[]>(initialJourney);
  const [reviews, setReviews] = useState<ReaderReview[]>(initialReviews);
  const [prevBooks, setPrevBooks] = useState(initialBooks);
  const [prevJourney, setPrevJourney] = useState(initialJourney);
  const [prevReviews, setPrevReviews] = useState(initialReviews);

  if (initialBooks !== prevBooks) {
    setPrevBooks(initialBooks);
    setBooks(initialBooks);
  }
  if (initialJourney !== prevJourney) {
    setPrevJourney(initialJourney);
    setJourney(initialJourney);
  }
  if (initialReviews !== prevReviews) {
    setPrevReviews(initialReviews);
    setReviews(initialReviews);
  }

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
      <section className="relative overflow-hidden border-b border-[#D4C5A5]/20">
        {/* Warm atmospheric sunset backdrop inherited from flagship book art */}
        {activeEdition?.frontCoverUrl && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <img
              src={activeEdition.frontCoverUrl}
              alt=""
              className="h-full w-full scale-110 object-cover opacity-[0.16] blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131211]/95 via-[#131211]/78 to-[#131211]/65" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131211] via-transparent to-[#131211]/80" />
          </div>
        )}

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="animate-fade-up space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4C5A5]/35 bg-[#262320]/80 px-4 py-1.5 text-[11px] tracking-[0.26em] text-[#ebd9b4] uppercase shadow-sm">
              <Feather className="h-3.5 w-3.5 text-[#d9914e]" />
              <EditableBilingual
                value={activeSettings.heroEyebrow}
                label="Hero Eyebrow"
                onSave={async (next) => {
                  await saveSettings({ ...activeSettings, heroEyebrow: next });
                }}
              />
            </div>

            <div className="space-y-4">
              <h1 className="font-literary text-5xl leading-[1.02] font-medium tracking-[0.06em] text-[#F1EBDD] uppercase sm:text-6xl lg:text-7xl">
                <EditableBilingual
                  value={activeSettings.authorName}
                  label="Author Name"
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, authorName: next });
                  }}
                />
              </h1>
              <p className="font-literary text-2xl italic leading-snug text-[#ebd9b4] sm:text-3xl">
                <EditableBilingual
                  value={activeSettings.heroTagline}
                  label="Hero Tagline"
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, heroTagline: next });
                  }}
                />
              </p>
              <p className="max-w-xl text-base leading-relaxed text-[#F1EBDD]/85 sm:text-lg">
                <EditableBilingual
                  value={activeSettings.heroSubtitle}
                  label="Hero Subtitle"
                  multiline
                  onSave={async (next) => {
                    await saveSettings({
                      ...activeSettings,
                      heroSubtitle: next,
                    });
                  }}
                />
              </p>
            </div>

            <blockquote className="max-w-xl border-l-2 border-[#d9914e]/75 pl-5 font-literary text-lg italic leading-relaxed text-[#F1EBDD]/90">
              “
              <EditableBilingual
                value={activeSettings.heroQuote}
                label="Hero Author Quote"
                multiline
                onSave={async (next) => {
                  await saveSettings({ ...activeSettings, heroQuote: next });
                }}
              />
              ”
              <footer className="mt-2 font-sans text-xs not-italic tracking-[0.2em] text-[#D4C5A5] uppercase">
                — {pickText(activeSettings.authorName, locale)}
              </footer>
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/books"
                className="gold-shimmer-btn inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase"
              >
                <span>{t.hero.exploreBooks}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/stories"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D4C5A5]/45 bg-[#262320]/70 px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F1EBDD] uppercase transition hover:border-[#ebd9b4] hover:bg-[#35302c]"
              >
                <BookOpen className="h-4 w-4 text-[#ebd9b4]" />
                <span>{t.hero.readStories}</span>
              </Link>
              <Link
                href="/about"
                className="px-3 py-2 text-xs tracking-[0.16em] text-[#D4C5A5]/90 uppercase underline-offset-4 transition hover:text-[#ebd9b4] hover:underline"
              >
                {t.hero.aboutAuthor}
              </Link>
            </div>
          </div>

          {/* Author Portrait + Side-by-Side EN & HI Book Showcase */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="relative mx-auto max-w-md space-y-5">
              <div className="amber-halo pointer-events-none absolute -inset-10 rounded-full" />
              <div className="relative overflow-hidden rounded-xl border border-[#D4C5A5]/35 bg-[#262320] gold-glow">
                <div className="aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#f4efe4] via-[#ebe3d3] to-[#262320]">
                  <AuthorPortraitWithAlbum
                    primarySrc={
                      activeSettings.authorPhotoUrl ||
                      "/images/author/author-reading.jpg"
                    }
                    alt={pickText(activeSettings.authorName, locale)}
                    caption={pickText(activeSettings.authorPhotoCaption, locale)}
                    onSavePrimary={async (nextUrl) => {
                      await saveSettings({
                        ...activeSettings,
                        authorPhotoUrl: nextUrl,
                      });
                    }}
                  />
                </div>
                <div className="border-t border-[#D4C5A5]/15 bg-[#131211]/92 px-5 py-3 text-center">
                  <p className="text-[11px] tracking-wide text-[#D4C5A5]/85">
                    <EditableBilingual
                      value={activeSettings.authorPhotoCaption}
                      label="Author Photo Caption"
                      onSave={async (next) => {
                        await saveSettings({
                          ...activeSettings,
                          authorPhotoCaption: next,
                        });
                      }}
                    />
                  </p>
                </div>
              </div>

              {/* Clean Side-by-Side English & Hindi Editions (No Portrait Overlap) */}
              {featuredBook && (
                <div className="relative z-10 grid grid-cols-2 gap-4">
                  <Link
                    href={`/books/${featuredBook.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-[#D4C5A5]/25 bg-[#1a1816]/90 p-2.5 transition duration-300 hover:-translate-y-1 hover:border-[#D4C5A5]/60"
                  >
                    <img
                      src={featuredBook.editions.en.frontCoverUrl}
                      alt={featuredBook.editions.en.title}
                      className="h-20 w-14 shrink-0 rounded-r rounded-l-[2px] border border-[#D4C5A5]/30 object-cover shadow-md transition duration-300 group-hover:scale-105"
                    />
                    <div className="min-w-0">
                      <span className="block text-[9px] tracking-[0.18em] text-[#D4C5A5] uppercase">
                        English Edition
                      </span>
                      <p className="mt-0.5 line-clamp-2 font-literary text-sm leading-tight text-[#F1EBDD]">
                        {featuredBook.editions.en.title}
                      </p>
                    </div>
                  </Link>

                  {featuredBook.editions.hi.enabled && (
                    <Link
                      href={`/books/${featuredBook.slug}`}
                      className="group flex items-center gap-3 rounded-xl border border-[#ebd9b4]/40 bg-[#1f1c18]/95 p-2.5 shadow-lg transition duration-500 hover:-translate-y-2 hover:scale-[1.03] hover:border-[#ebd9b4] hover:shadow-[0_18px_40px_-10px_rgba(217,145,78,0.45)]"
                    >
                      <img
                        src={featuredBook.editions.hi.frontCoverUrl}
                        alt={featuredBook.editions.hi.title}
                        className="h-20 w-14 shrink-0 rounded-r rounded-l-[2px] border border-[#ebd9b4]/45 object-cover shadow-md transition duration-500 group-hover:rotate-2 group-hover:scale-110"
                      />
                      <div className="min-w-0">
                        <span className="block text-[9px] tracking-[0.18em] text-[#ebd9b4] uppercase">
                          हिंदी Edition
                        </span>
                        <p className="mt-0.5 line-clamp-2 font-literary text-sm leading-tight text-[#F1EBDD]">
                          {featuredBook.editions.hi.title}
                        </p>
                      </div>
                    </Link>
                  )}
                </div>
              )}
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
                  <EditableCopy
                    copyKey="home.aboutEyebrow"
                    fallbackEn={tEn.home.aboutEyebrow}
                    fallbackHi={tHi.home.aboutEyebrow}
                    label="About Section Eyebrow"
                  />
                </p>
                <h2 className="mt-3 font-literary text-3xl leading-tight text-[#F1EBDD] sm:text-4xl">
                  <EditableCopy
                    copyKey="home.aboutHeading"
                    fallbackEn={tEn.home.aboutHeading}
                    fallbackHi={tHi.home.aboutHeading}
                    label="About Section Heading"
                  />
                </h2>
                <div className="mt-5 h-px w-16 bg-[#D4C5A5]/50" />
              </div>

              <div className="space-y-6 md:col-span-8">
                <p className="text-base leading-[1.85] text-[#F1EBDD]/85 sm:text-lg">
                  <EditableBilingual
                    value={activeSettings.shortBio}
                    label="Short Author Introduction"
                    multiline
                    onSave={async (next) => {
                      await saveSettings({ ...activeSettings, shortBio: next });
                    }}
                  />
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
                    <EditableCopy
                      copyKey="home.booksEyebrow"
                      fallbackEn={tEn.home.booksEyebrow}
                      fallbackHi={tHi.home.booksEyebrow}
                      label="Books Section Eyebrow"
                    />
                  </p>
                  <h2 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-5xl">
                    <EditableCopy
                      copyKey="home.booksHeading"
                      fallbackEn={tEn.home.booksHeading}
                      fallbackHi={tHi.home.booksHeading}
                      label="Books Section Heading"
                    />
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F1EBDD]/70 sm:text-base">
                    <EditableCopy
                      copyKey="home.booksLead"
                      fallbackEn={tEn.home.booksLead}
                      fallbackHi={tHi.home.booksLead}
                      label="Books Section Lead"
                      multiline
                    />
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 self-start">
                  <BookInlineEditorButton
                    book={featuredBook}
                    onSaved={(saved) =>
                      setBooks((prev) =>
                        prev.map((b) => (b.id === saved.id ? saved : b))
                      )
                    }
                  />
                  <Link
                    href="/books"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#D4C5A5] uppercase hover:text-[#F1EBDD]"
                  >
                    <span>{t.home.exploreAllBooks}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="literary-card relative overflow-hidden rounded-2xl p-6 sm:p-10 lg:p-14">
                <div className="amber-halo pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full" />
                <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12">
                  {/* Cover Showcase */}
                  <div className="relative flex justify-center lg:col-span-5">
                    <div className="amber-halo pointer-events-none absolute inset-4 rounded-full" />
                    <BookCoverCard
                      edition={activeEdition}
                      authorName={pickText(activeSettings.authorName, locale)}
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
                          {activeEdition.publisherName ||
                            featuredBook.publisherName}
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

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {activeEdition.amazonUrl && (
                        <a
                          href={activeEdition.amazonUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.15em] uppercase"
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
                      {activeEdition.publisherUrl && (
                        <a
                          href={activeEdition.publisherUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/35 px-5 py-3 text-xs font-medium tracking-[0.15em] text-[#D4C5A5] uppercase transition hover:border-[#D4C5A5] hover:bg-[#D4C5A5]/10"
                        >
                          <Building2 className="h-3.5 w-3.5" />
                          <span>
                            {activeEdition.publisherName || t.book.buyPublisher}
                          </span>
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
                  <EditableCopy
                    copyKey="home.upcomingEyebrow"
                    fallbackEn={tEn.home.upcomingEyebrow}
                    fallbackHi={tHi.home.upcomingEyebrow}
                    label="Upcoming Eyebrow"
                  />
                </p>
                <h2 className="mt-2 font-literary text-3xl text-[#F1EBDD] sm:text-4xl">
                  <EditableCopy
                    copyKey="home.upcomingHeading"
                    fallbackEn={tEn.home.upcomingHeading}
                    fallbackHi={tHi.home.upcomingHeading}
                    label="Upcoming Heading"
                  />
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
                    <div className="literary-card flex h-full flex-col gap-8 rounded-2xl p-7 sm:flex-row sm:items-center">
                      <div className="shrink-0">
                        <BookCoverCard
                          edition={ed}
                          authorName={pickText(
                            activeSettings.authorName,
                            locale
                          )}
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
                        <div className="flex flex-wrap items-center gap-3">
                          <Link
                            href={`/books/${book.slug}`}
                            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#D4C5A5] uppercase hover:text-[#F1EBDD]"
                          >
                            <span>{t.book.viewBookPage}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <BookInlineEditorButton
                            book={book}
                            onSaved={(saved) =>
                              setBooks((prev) =>
                                prev.map((b) => (b.id === saved.id ? saved : b))
                              )
                            }
                          />
                        </div>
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
                  <EditableCopy
                    copyKey="home.readingRoomEyebrow"
                    fallbackEn={tEn.home.readingRoomEyebrow}
                    fallbackHi={tHi.home.readingRoomEyebrow}
                    label="Reading Room Eyebrow"
                  />
                </p>
                <h2 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-5xl">
                  <EditableCopy
                    copyKey="home.readingRoomHeading"
                    fallbackEn={tEn.home.readingRoomHeading}
                    fallbackHi={tHi.home.readingRoomHeading}
                    label="Reading Room Heading"
                  />
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-[#F1EBDD]/70 sm:text-base">
                  <EditableCopy
                    copyKey="home.readingRoomLead"
                    fallbackEn={tEn.home.readingRoomLead}
                    fallbackHi={tHi.home.readingRoomLead}
                    label="Reading Room Lead"
                    multiline
                  />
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
                  className="literary-card group flex h-full flex-col justify-between rounded-2xl p-7 hover:-translate-y-1"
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
                <EditableCopy
                  copyKey="home.reviewsEyebrow"
                  fallbackEn={tEn.home.reviewsEyebrow}
                  fallbackHi={tHi.home.reviewsEyebrow}
                  label="Reviews Eyebrow"
                />
              </p>
              <h2 className="mt-2 font-literary text-3xl text-[#F1EBDD] sm:text-4xl">
                <EditableCopy
                  copyKey="home.reviewsHeading"
                  fallbackEn={tEn.home.reviewsHeading}
                  fallbackHi={tHi.home.reviewsHeading}
                  label="Reviews Heading"
                />
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.slice(0, 3).map((rev, idx) => (
              <Reveal key={rev.id} delay={idx * 90}>
                <div className="literary-card flex h-full flex-col justify-between rounded-2xl p-7">
                  <div>
                    <Quote className="h-6 w-6 text-[#D4C5A5]/50" />
                    <p className="mt-4 font-literary text-lg italic leading-relaxed text-[#F1EBDD]/90">
                      “
                      <EditableBilingual
                        value={rev.quote}
                        label={`Review Quote (${rev.readerName})`}
                        multiline
                        onSave={async (next) => {
                          const updated = { ...rev, quote: next };
                          const saved = await saveReview(updated);
                          if (saved) {
                            setReviews((prev) =>
                              prev.map((r) => (r.id === saved.id ? saved : r))
                            );
                          }
                        }}
                      />
                      ”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#D4C5A5]/10 pt-4 text-xs">
                    <p className="font-semibold tracking-wider text-[#D4C5A5] uppercase">
                      <EditableText
                        value={rev.readerName}
                        label="Reviewer Name"
                        onSave={async (next) => {
                          const saved = await saveReview({
                            ...rev,
                            readerName: next,
                          });
                          if (saved) {
                            setReviews((prev) =>
                              prev.map((r) => (r.id === saved.id ? saved : r))
                            );
                          }
                        }}
                      />
                    </p>
                    <p className="mt-0.5 text-[#F1EBDD]/55">
                      <EditableText
                        value={rev.location}
                        label="Reviewer City"
                        onSave={async (next) => {
                          const saved = await saveReview({
                            ...rev,
                            location: next,
                          });
                          if (saved) {
                            setReviews((prev) =>
                              prev.map((r) => (r.id === saved.id ? saved : r))
                            );
                          }
                        }}
                      />{" "}
                      · {rev.bookTitle}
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
                    <EditableCopy
                      copyKey="home.newsletterEyebrow"
                      fallbackEn={tEn.home.newsletterEyebrow}
                      fallbackHi={tHi.home.newsletterEyebrow}
                      label="Newsletter Eyebrow"
                    />
                  </p>
                  <h3 className="mt-2 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
                    <EditableCopy
                      copyKey="home.newsletterHeading"
                      fallbackEn={tEn.home.newsletterHeading}
                      fallbackHi={tHi.home.newsletterHeading}
                      label="Newsletter Heading"
                    />
                  </h3>
                  <p className="mt-2 text-sm text-[#F1EBDD]/70">
                    <EditableCopy
                      copyKey="home.newsletterLead"
                      fallbackEn={tEn.home.newsletterLead}
                      fallbackHi={tHi.home.newsletterLead}
                      label="Newsletter Lead"
                      multiline
                    />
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
                  <EditableCopy
                    copyKey="home.journeyEyebrow"
                    fallbackEn={tEn.home.journeyEyebrow}
                    fallbackHi={tHi.home.journeyEyebrow}
                    label="Journey Eyebrow"
                  />
                </p>
                <h2 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-5xl">
                  <EditableCopy
                    copyKey="home.journeyHeading"
                    fallbackEn={tEn.home.journeyHeading}
                    fallbackHi={tHi.home.journeyHeading}
                    label="Journey Heading"
                  />
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-[#F1EBDD]/70 sm:text-base">
                  <EditableCopy
                    copyKey="home.journeyLead"
                    fallbackEn={tEn.home.journeyLead}
                    fallbackHi={tHi.home.journeyLead}
                    label="Journey Lead"
                    multiline
                  />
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
                <div className="literary-card relative h-full rounded-2xl p-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="tracking-[0.2em] text-[#D4C5A5] uppercase">
                      <EditableBilingual
                        value={step.phase}
                        label="Milestone Phase"
                        onSave={async (next) => {
                          const saved = await saveJourney({
                            ...step,
                            phase: next,
                          });
                          if (saved) {
                            setJourney((prev) =>
                              prev.map((j) => (j.id === saved.id ? saved : j))
                            );
                          }
                        }}
                      />
                    </span>
                    <span className="rounded bg-[#151515] px-2.5 py-0.5 text-[11px] text-[#F1EBDD]/70">
                      <EditableText
                        value={step.year}
                        label="Milestone Year"
                        onSave={async (next) => {
                          const saved = await saveJourney({
                            ...step,
                            year: next,
                          });
                          if (saved) {
                            setJourney((prev) =>
                              prev.map((j) => (j.id === saved.id ? saved : j))
                            );
                          }
                        }}
                      />
                    </span>
                  </div>
                  <h3 className="mt-4 font-literary text-2xl text-[#F1EBDD]">
                    <EditableBilingual
                      value={step.title}
                      label="Milestone Title"
                      onSave={async (next) => {
                        const saved = await saveJourney({
                          ...step,
                          title: next,
                        });
                        if (saved) {
                          setJourney((prev) =>
                            prev.map((j) => (j.id === saved.id ? saved : j))
                          );
                        }
                      }}
                    />
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F1EBDD]/75">
                    <EditableBilingual
                      value={step.description}
                      label="Milestone Description"
                      multiline
                      onSave={async (next) => {
                        const saved = await saveJourney({
                          ...step,
                          description: next,
                        });
                        if (saved) {
                          setJourney((prev) =>
                            prev.map((j) => (j.id === saved.id ? saved : j))
                          );
                        }
                      }}
                    />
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
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/40 p-8 sm:p-10">
              <div>
                <div className="flex items-center gap-3 text-xs tracking-[0.24em] text-[#D4C5A5] uppercase">
                  <Building2 className="h-4 w-4" />
                  <span>{t.home.publisherEyebrow}</span>
                </div>
                <h3 className="mt-4 font-literary text-3xl text-[#F1EBDD]">
                  <EditableBilingual
                    value={activeSettings.publisherName}
                    label="Publisher Name"
                    onSave={async (next) => {
                      await saveSettings({
                        ...activeSettings,
                        publisherName: next,
                      });
                    }}
                  />
                </h3>
                <p className="mt-1 font-literary text-base italic text-[#D4C5A5]">
                  <EditableBilingual
                    value={activeSettings.publisherTagline}
                    label="Publisher Tagline"
                    onSave={async (next) => {
                      await saveSettings({
                        ...activeSettings,
                        publisherTagline: next,
                      });
                    }}
                  />
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#F1EBDD]/75">
                  <EditableBilingual
                    value={activeSettings.publisherDescription}
                    label="Publisher Description"
                    multiline
                    onSave={async (next) => {
                      await saveSettings({
                        ...activeSettings,
                        publisherDescription: next,
                      });
                    }}
                  />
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

          <Reveal delay={100}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D4C5A5]/20 bg-gradient-to-br from-[#292725]/50 to-[#151515] p-8 sm:p-10">
              <div>
                <div className="flex items-center gap-3 text-xs tracking-[0.24em] text-[#D4C5A5] uppercase">
                  <Mail className="h-4 w-4" />
                  <span>{t.home.contactEyebrow}</span>
                </div>
                <h3 className="mt-4 font-literary text-3xl text-[#F1EBDD]">
                  <EditableCopy
                    copyKey="home.contactHeading"
                    fallbackEn={tEn.home.contactHeading}
                    fallbackHi={tHi.home.contactHeading}
                    label="Contact Card Heading"
                  />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F1EBDD]/75">
                  <EditableCopy
                    copyKey="home.contactLead"
                    fallbackEn={tEn.home.contactLead}
                    fallbackHi={tHi.home.contactLead}
                    label="Contact Card Lead"
                    multiline
                  />
                </p>
                <div className="mt-6 grid grid-cols-1 gap-2.5 text-xs text-[#F1EBDD]/80 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#D4C5A5]/15 bg-[#151515]/70 px-3.5 py-2.5">
                    {t.contact.enquiryTypes.signed_copy}
                  </div>
                  <div className="rounded-lg border border-[#D4C5A5]/15 bg-[#151515]/70 px-3.5 py-2.5">
                    {t.contact.enquiryTypes.speaking}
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
                  <EditableText
                    value={activeSettings.contactEmail}
                    label="Contact Email"
                    onSave={async (next) => {
                      await saveSettings({
                        ...activeSettings,
                        contactEmail: next,
                      });
                    }}
                  />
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
