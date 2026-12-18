"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  ExternalLink,
  Mail,
  ShoppingBag,
  X,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { BookCoverCard } from "./BookCoverCard";
import { NewsletterForm } from "./NewsletterForm";
import {
  EditableBilingual,
  EditableCopy,
  EditableText,
} from "./inline/EditableText";
import { AuthorPortraitWithAlbum } from "./AuthorAlbumModal";
import { BookInlineEditorButton } from "./inline/BookInlineModal";
import { useDialogA11y } from "@/lib/useDialogA11y";
import { pickText, STORY_CATEGORIES, UI_COPY } from "@/lib/i18n";
import type {
  Book,
  JourneyMilestone,
  Locale,
  ReaderReview,
  SiteSettings,
  Story,
  StoryCategory,
} from "@/lib/types";

const CATEGORY_TEXT_COLOR: Record<StoryCategory, string> = {
  short_stories: "text-[#2B4C7E]",
  emotional_writings: "text-[#9E3B52]",
  life_relationships: "text-[#C2592B]",
  poetry_shayari: "text-[#7A3E8F]",
  reflections: "text-[#2E6F5E]",
};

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
  const excerptDialogRef = useDialogA11y(excerptOpen, () =>
    setExcerptOpen(false)
  );

  const activeEdition = featuredBook
    ? featuredEditionLang === "hi" && featuredBook.editions.hi.enabled
      ? featuredBook.editions.hi
      : featuredBook.editions.en
    : null;

  const previewStories = stories.slice(0, 4);
  const categoryList = Object.keys(STORY_CATEGORIES) as StoryCategory[];

  return (
    <div className="bg-[#FBF7F0] text-[#1F1B18]">
      {/* SECTION 1 — EDITORIAL HERO BANNER */}
      <section className="border-b border-[#DFD1BE] bg-[#FBF7F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#9E3B52] uppercase">
              <EditableBilingual
                value={activeSettings.heroEyebrow}
                label="Hero Eyebrow"
                onSave={async (next) => {
                  await saveSettings({ ...activeSettings, heroEyebrow: next });
                }}
              />
            </p>

            <div className="space-y-3">
              <h1 className="font-literary text-[2.6rem] leading-[1.06] font-semibold tracking-[-0.01em] text-[#1F1B18] sm:text-6xl lg:text-[4.25rem]">
                <EditableBilingual
                  value={activeSettings.authorName}
                  label="Author Name"
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, authorName: next });
                  }}
                />
              </h1>
              <div className="h-px w-16 bg-[#C2592B]" />
              <p className="pt-1 font-literary text-xl font-medium italic leading-snug text-[#C2592B] sm:text-2xl lg:text-[1.7rem]">
                <EditableBilingual
                  value={activeSettings.heroTagline}
                  label="Hero Tagline"
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, heroTagline: next });
                  }}
                />
              </p>
            </div>

            <p className="max-w-xl text-base leading-[1.85] text-[#4E463F] sm:text-[17px]">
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

            <blockquote className="max-w-xl border-l-2 border-[#C2592B] pl-5 font-literary text-lg italic leading-relaxed text-[#2C2520]">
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
              <footer className="mt-2 font-sans text-[11px] font-medium not-italic tracking-[0.18em] text-[#7A6F64] uppercase">
                — {pickText(activeSettings.authorName, locale)}
              </footer>
            </blockquote>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/books"
                className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
              >
                <span>{t.hero.exploreBooks}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/stories"
                className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/35 bg-[#FFFDF9] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
              >
                <BookOpen className="h-4 w-4" />
                <span>{t.hero.readStories}</span>
              </Link>
              <Link
                href="/about"
                className="px-2 py-2 text-xs font-semibold tracking-[0.14em] text-[#4E463F] uppercase underline-offset-4 transition hover:text-[#C2592B] hover:underline"
              >
                {t.hero.aboutAuthor}
              </Link>
            </div>
          </div>

          {/* Framed Author Portrait + Interactive Album */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[360px] rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-3 shadow-[0_18px_45px_-24px_rgba(31,27,24,0.2)] lg:max-w-sm">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F4ECE0]">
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
              <p className="px-3 pt-3 pb-1 text-center text-[11px] font-medium tracking-wide text-[#7A6F64]">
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
        </div>
      </section>

      {/* SECTION 2 — SHORT AUTHOR INTRODUCTION */}
      <section className="border-b border-[#DFD1BE] bg-[#FFFDF9] py-14 sm:py-18 lg:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#C2592B] uppercase">
                <EditableCopy
                  copyKey="home.aboutEyebrow"
                  fallbackEn={tEn.home.aboutEyebrow}
                  fallbackHi={tHi.home.aboutEyebrow}
                  label="About Section Eyebrow"
                />
              </p>
              <h2 className="mt-2 font-literary text-3xl leading-tight font-semibold text-[#1F1B18] sm:text-4xl">
                <EditableCopy
                  copyKey="home.aboutHeading"
                  fallbackEn={tEn.home.aboutHeading}
                  fallbackHi={tHi.home.aboutHeading}
                  label="About Section Heading"
                />
              </h2>
            </div>

            <div className="space-y-6 md:col-span-8">
              <p className="text-base leading-[1.9] text-[#4E463F] sm:text-lg">
                <EditableBilingual
                  value={activeSettings.shortBio}
                  label="Short Author Introduction"
                  multiline
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, shortBio: next });
                  }}
                />
              </p>

              <div className="flex flex-wrap items-center gap-6 border-t border-[#E5DACB] pt-5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C2592B] uppercase underline-offset-4 hover:underline"
                >
                  <span>{t.home.readMyStory}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase underline-offset-4 hover:underline"
                >
                  <span>{t.home.discoverJourney}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — FEATURED PUBLISHED BOOK */}
      {featuredBook && activeEdition && (
        <section className="border-b border-[#DFD1BE] bg-[#FBF7F0] py-14 sm:py-18 lg:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.24em] text-[#2B4C7E] uppercase">
                  <EditableCopy
                    copyKey="home.booksEyebrow"
                    fallbackEn={tEn.home.booksEyebrow}
                    fallbackHi={tHi.home.booksEyebrow}
                    label="Books Section Eyebrow"
                  />
                </p>
                <h2 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-5xl">
                  <EditableCopy
                    copyKey="home.booksHeading"
                    fallbackEn={tEn.home.booksHeading}
                    fallbackHi={tHi.home.booksHeading}
                    label="Books Section Heading"
                  />
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4E463F] sm:text-base">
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFD1BE] bg-[#FFFDF9] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#1F1B18] uppercase transition hover:border-[#C2592B] hover:text-[#C2592B]"
                >
                  <span>{t.home.exploreAllBooks}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 shadow-xs sm:p-10 lg:p-14">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="flex justify-center lg:col-span-5">
                  <BookCoverCard
                    edition={activeEdition}
                    authorName={pickText(activeSettings.authorName, locale)}
                    status={featuredBook.status}
                    publisherName={featuredBook.publisherName}
                    locale={locale}
                    size="lg"
                  />
                </div>

                <div className="space-y-6 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase">
                      {featuredBook.status === "published"
                        ? t.home.publishedBadge
                        : t.home.comingSoonBadge}
                    </span>

                    <div className="inline-flex rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-1 text-xs">
                      <button
                        type="button"
                        onClick={() => setFeaturedEditionLang("en")}
                        className={`rounded-full px-3.5 py-1 transition ${
                          featuredEditionLang === "en"
                            ? "bg-[#1F1B18] font-semibold text-[#FFFDF9]"
                            : "text-[#4E463F] hover:text-[#1F1B18]"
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
                              ? "bg-[#1F1B18] font-semibold text-[#FFFDF9]"
                              : "text-[#4E463F] hover:text-[#1F1B18]"
                          }`}
                        >
                          {t.book.hindiEdition}
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#9E3B52] uppercase">
                      {pickText(featuredBook.genre, locale)}
                    </p>
                    <h3 className="mt-2 font-literary text-3xl leading-tight font-semibold text-[#1F1B18] sm:text-4xl lg:text-[2.75rem]">
                      {activeEdition.title}
                    </h3>
                    <p className="mt-1.5 font-literary text-lg italic text-[#C2592B] sm:text-xl">
                      {activeEdition.subtitle}
                    </p>
                  </div>

                  <p className="text-base leading-[1.88] text-[#4E463F]">
                    {activeEdition.description}
                  </p>

                  {/* Clean Hairline Book Specification Rows */}
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-y border-[#E5DACB] py-4 text-xs sm:grid-cols-4">
                    <div>
                      <dt className="font-semibold text-[#7A6F64] uppercase">
                        {t.book.publisherLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#1F1B18]">
                        {activeEdition.publisherName ||
                          featuredBook.publisherName}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#7A6F64] uppercase">
                        {t.book.releaseLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#1F1B18]">
                        {activeEdition.publicationDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#7A6F64] uppercase">
                        {t.book.isbnLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#1F1B18]">
                        {activeEdition.isbn}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#7A6F64] uppercase">
                        {t.book.formatLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#1F1B18]">
                        {activeEdition.format}
                        {activeEdition.priceDisplay && (
                          <span className="ml-1.5 font-semibold text-[#2E6F5E]">
                            · {activeEdition.priceDisplay}
                          </span>
                        )}
                      </dd>
                    </div>
                  </dl>

                  {/* Clear Primary Actions & Store Links */}
                  <div className="space-y-4 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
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
                      {activeEdition.sampleExcerpt && (
                        <button
                          type="button"
                          onClick={() => setExcerptOpen(true)}
                          className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/35 bg-[#FFFDF9] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>{t.book.previewExcerpt}</span>
                        </button>
                      )}
                      {activeEdition.flipkartUrl && (
                        <a
                          href={activeEdition.flipkartUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#1F1B18] uppercase transition hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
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
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#2E6F5E] uppercase transition hover:border-[#2E6F5E]"
                        >
                          <Building2 className="h-3.5 w-3.5" />
                          <span>
                            {activeEdition.publisherName || t.book.buyPublisher}
                          </span>
                        </a>
                      )}
                    </div>

                    <div>
                      <Link
                        href={`/books/${featuredBook.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#C2592B] uppercase underline-offset-4 hover:underline"
                      >
                        <span>{t.book.viewBookPage}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4 — FORTHCOMING BOOKS (VISUALLY SECONDARY) */}
      {upcomingBooks.length > 0 && (
        <section className="border-b border-[#DFD1BE] bg-[#F4ECE0]/60 py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.24em] text-[#9E3B52] uppercase">
                  <EditableCopy
                    copyKey="home.upcomingEyebrow"
                    fallbackEn={tEn.home.upcomingEyebrow}
                    fallbackHi={tHi.home.upcomingEyebrow}
                    label="Upcoming Eyebrow"
                  />
                </p>
                <h2 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
                  <EditableCopy
                    copyKey="home.upcomingHeading"
                    fallbackEn={tEn.home.upcomingHeading}
                    fallbackHi={tHi.home.upcomingHeading}
                    label="Upcoming Heading"
                  />
                </h2>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {upcomingBooks.map((book) => {
                const ed =
                  locale === "hi" && book.editions.hi.enabled
                    ? book.editions.hi
                    : book.editions.en;
                return (
                  <div
                    key={book.id}
                    className="flex flex-col items-center gap-6 rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 text-center sm:flex-row sm:items-start sm:text-left"
                  >
                    <div className="shrink-0">
                      <BookCoverCard
                        edition={ed}
                        authorName={pickText(activeSettings.authorName, locale)}
                        status={book.status}
                        publisherName={book.publisherName}
                        locale={locale}
                        allowFlip={false}
                        size="sm"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between space-y-4">
                      <div>
                        <span className="inline-block rounded-full border border-[#9E3B52]/25 bg-[#FCEEF2] px-3 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#9E3B52] uppercase">
                          {t.home.comingSoonBadge} · {ed.publicationDate}
                        </span>
                        <h3 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18]">
                          {ed.title}
                        </h3>
                        <p className="mt-1 font-literary text-base italic text-[#C2592B]">
                          {ed.subtitle}
                        </p>
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4E463F]">
                          {ed.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1 sm:justify-start">
                        <Link
                          href={`/books/${book.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#C2592B] uppercase underline-offset-4 hover:underline"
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
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5 — THE READING ROOM (SELECTED WRITINGS) */}
      <section className="border-b border-[#DFD1BE] bg-[#FFFDF9] py-14 sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#2B4C7E] uppercase">
                <EditableCopy
                  copyKey="home.readingRoomEyebrow"
                  fallbackEn={tEn.home.readingRoomEyebrow}
                  fallbackHi={tHi.home.readingRoomEyebrow}
                  label="Reading Room Eyebrow"
                />
              </p>
              <h2 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-5xl">
                <EditableCopy
                  copyKey="home.readingRoomHeading"
                  fallbackEn={tEn.home.readingRoomHeading}
                  fallbackHi={tHi.home.readingRoomHeading}
                  label="Reading Room Heading"
                />
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm text-[#4E463F] sm:text-base">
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
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#2B4C7E]/30 bg-[#FFFDF9] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
            >
              <span>{t.home.enterReadingRoom}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Quiet Category Filter Links */}
          <div className="no-scrollbar -mx-4 mb-10 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {categoryList.map((cat) => (
              <Link
                key={cat}
                href={`/stories?category=${cat}`}
                className="shrink-0 rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-1.5 text-xs font-medium text-[#4E463F] transition hover:border-[#C2592B] hover:text-[#C2592B]"
              >
                {STORY_CATEGORIES[cat][locale]}
              </Link>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {previewStories.map((story) => {
              const catColor =
                CATEGORY_TEXT_COLOR[story.category] ?? "text-[#2B4C7E]";
              return (
                <Link
                  key={story.id}
                  href={`/stories/${story.slug}`}
                  className="literary-card group flex h-full flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
                      <span className={catColor}>
                        {STORY_CATEGORIES[story.category]?.[locale] ??
                          story.category}
                      </span>
                      <span className="text-[#7A6F64]">
                        {story.language === "hi" ? "हिंदी" : "English"}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-literary text-2xl leading-snug font-semibold text-[#1F1B18] transition group-hover:text-[#C2592B] sm:text-[1.75rem]">
                      {story.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4E463F]">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5DACB] pt-4 text-xs text-[#7A6F64]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#7A6F64]" />
                      {story.readingTimeMinutes} {t.stories.minRead}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.14em] text-[#C2592B] uppercase">
                      <span>{t.stories.readFull}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — READER VOICES & LITERARY DISPATCH */}
      <section className="border-b border-[#DFD1BE] bg-[#FBF7F0] py-14 sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#9E3B52] uppercase">
              <EditableCopy
                copyKey="home.reviewsEyebrow"
                fallbackEn={tEn.home.reviewsEyebrow}
                fallbackHi={tHi.home.reviewsEyebrow}
                label="Reviews Eyebrow"
              />
            </p>
            <h2 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
              <EditableCopy
                copyKey="home.reviewsHeading"
                fallbackEn={tEn.home.reviewsHeading}
                fallbackHi={tHi.home.reviewsHeading}
                label="Reviews Heading"
              />
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {reviews.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="flex h-full flex-col justify-between border-t-2 border-[#DFD1BE] pt-5"
              >
                <p className="font-literary text-lg italic leading-relaxed text-[#2C2520]">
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
                <div className="mt-5 text-xs">
                  <p className="font-semibold tracking-wider text-[#1F1B18] uppercase">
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
                  <p className="mt-0.5 text-[#7A6F64]">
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
            ))}
          </div>

          {/* Literary Dispatch Newsletter Card */}
          <div className="mt-14 rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                  <EditableCopy
                    copyKey="home.newsletterEyebrow"
                    fallbackEn={tEn.home.newsletterEyebrow}
                    fallbackHi={tHi.home.newsletterEyebrow}
                    label="Newsletter Eyebrow"
                  />
                </p>
                <h3 className="mt-2 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                  <EditableCopy
                    copyKey="home.newsletterHeading"
                    fallbackEn={tEn.home.newsletterHeading}
                    fallbackHi={tHi.home.newsletterHeading}
                    label="Newsletter Heading"
                  />
                </h3>
                <p className="mt-2 text-sm text-[#4E463F]">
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
        </div>
      </section>

      {/* SECTION 7 — CONCISE JOURNEY PREVIEW & AUTHOR INVITATION */}
      <section className="border-b border-[#DFD1BE] bg-[#FFFDF9] py-14 sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#2E6F5E] uppercase">
                <EditableCopy
                  copyKey="home.journeyEyebrow"
                  fallbackEn={tEn.home.journeyEyebrow}
                  fallbackHi={tHi.home.journeyEyebrow}
                  label="Journey Eyebrow"
                />
              </p>
              <h2 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
                <EditableCopy
                  copyKey="home.journeyHeading"
                  fallbackEn={tEn.home.journeyHeading}
                  fallbackHi={tHi.home.journeyHeading}
                  label="Journey Heading"
                />
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4E463F] sm:text-base">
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
              className="inline-flex items-center gap-2 self-start text-xs font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase underline-offset-4 hover:underline"
            >
              <span>{t.home.discoverJourney}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {journey.slice(0, 4).map((step) => (
              <div
                key={step.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD1BE] bg-[#FBF7F0] p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase">
                    <span className="text-[#C2592B]">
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
                    <span className="text-[#7A6F64]">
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
                  <h3 className="mt-3 font-literary text-xl font-semibold text-[#1F1B18]">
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
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4E463F]">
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLISHER & CONTACT INVITATION */}
      <section className="bg-[#FBF7F0] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-8 sm:p-10">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#2E6F5E] uppercase">
                <Building2 className="h-4 w-4" />
                <span>{t.home.publisherEyebrow}</span>
              </div>
              <h3 className="mt-4 font-literary text-3xl font-semibold text-[#1F1B18]">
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
              <p className="mt-1 font-literary text-base italic text-[#2E6F5E]">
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
              <p className="mt-4 text-sm leading-relaxed text-[#4E463F]">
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
            <div className="mt-8">
              <Link
                href="/publisher"
                className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E] bg-[#FFFDF9] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
              >
                <span>{t.home.visitPublisher}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-8 sm:p-10">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                <Mail className="h-4 w-4" />
                <span>{t.home.contactEyebrow}</span>
              </div>
              <h3 className="mt-4 font-literary text-3xl font-semibold text-[#1F1B18]">
                <EditableCopy
                  copyKey="home.contactHeading"
                  fallbackEn={tEn.home.contactHeading}
                  fallbackHi={tHi.home.contactHeading}
                  label="Contact Card Heading"
                />
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4E463F]">
                <EditableCopy
                  copyKey="home.contactLead"
                  fallbackEn={tEn.home.contactLead}
                  fallbackHi={tHi.home.contactLead}
                  label="Contact Card Lead"
                  multiline
                />
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
              >
                <span>{t.home.sendEnquiry}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <span className="text-xs font-medium text-[#7A6F64]">
                <EditableText
                  value={activeSettings.contactEmail}
                  label="Author Email"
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
        </div>
      </section>

      {/* SAMPLE EXCERPT MODAL */}
      {excerptOpen && activeEdition && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.book.previewExcerpt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/45 p-4 backdrop-blur-sm"
          onClick={() => setExcerptOpen(false)}
        >
          <div
            ref={excerptDialogRef}
            tabIndex={-1}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-7 text-[#1F1B18] shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DACB] pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                  {t.book.previewExcerpt}
                </p>
                <h4 className="mt-1 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                  {activeEdition.title}
                </h4>
              </div>
              <button
                type="button"
                aria-label={t.book.closePreview}
                onClick={() => setExcerptOpen(false)}
                className="rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-2 text-[#4E463F] hover:border-[#C2592B] hover:text-[#C2592B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 space-y-5 font-literary text-xl leading-[1.9] text-[#2C2520]">
              {activeEdition.sampleExcerpt.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {activeEdition.authorNote && (
              <div className="mt-8 rounded-xl border border-[#E5DACB] bg-[#FBF7F0] p-5">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C2592B] uppercase">
                  {t.book.authorsNote}
                </p>
                <p className="mt-2 font-literary text-base italic text-[#4E463F]">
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
