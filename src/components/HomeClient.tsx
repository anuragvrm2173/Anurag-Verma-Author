"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  ExternalLink,
  Mail,
  Quote,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { BookCoverCard } from "./BookCoverCard";
import { BehindThePagesSection } from "./BehindThePagesSection";
import { SmartImage } from "./SmartImage";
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
  const [storyFilter, setStoryFilter] = useState<"all" | "en" | "hi">("all");
  const [excerptOpen, setExcerptOpen] = useState(false);
  const excerptDialogRef = useDialogA11y(excerptOpen, () =>
    setExcerptOpen(false)
  );

  const activeEdition = featuredBook
    ? featuredEditionLang === "hi" && featuredBook.editions.hi.enabled
      ? featuredBook.editions.hi
      : featuredBook.editions.en
    : null;

  const previewStories = useMemo(() => {
    const list =
      storyFilter === "all"
        ? stories
        : stories.filter((s) => s.language === storyFilter);
    return list.slice(0, 4);
  }, [stories, storyFilter]);

  const categoryList = Object.keys(STORY_CATEGORIES) as StoryCategory[];

  return (
    <div className="bg-[#FBF7F0] text-[#1F1B18]">
      {/* 1. AUTHOR & FLAGSHIP BOOK HERO (Bestselling Author Pattern) */}
      <section className="border-b border-[#DFD1BE] bg-[#FBF7F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-20">
          {/* Left: Author Brand + Flagship Debut Hook + Immediate CTAs */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2.5">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#9E3B52] uppercase">
                <EditableBilingual
                  value={activeSettings.heroEyebrow}
                  label="Hero Eyebrow"
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, heroEyebrow: next });
                  }}
                />
              </p>

              <h1 className="font-literary text-[2.65rem] leading-[1.04] font-semibold tracking-[-0.015em] text-[#1F1B18] sm:text-6xl lg:text-[4.35rem]">
                <EditableBilingual
                  value={activeSettings.authorName}
                  label="Author Name"
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, authorName: next });
                  }}
                />
              </h1>

              <p className="font-literary text-xl font-medium italic leading-snug text-[#C2592B] sm:text-2xl lg:text-[1.75rem]">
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

            {/* Quick Start Navigation for Any First-Time Visitor */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {featuredBook ? (
                <a
                  href="#featured-book"
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>
                    {locale === "hi"
                      ? "प्रकाशित पुस्तक देखें"
                      : "Explore the Book"}
                  </span>
                </a>
              ) : (
                <Link
                  href="/books"
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase"
                >
                  <span>{t.hero.exploreBooks}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              <Link
                href="/stories"
                className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/35 bg-[#FFFDF9] px-6 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {locale === "hi" ? "निःशुल्क कहानियाँ पढ़ें" : "Start Reading Free"}
                </span>
              </Link>

              {activeEdition?.sampleExcerpt && (
                <button
                  type="button"
                  onClick={() => setExcerptOpen(true)}
                  className="px-2 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#C2592B] uppercase underline-offset-4 hover:underline"
                >
                  {locale === "hi" ? "अंश पढ़ें" : "Read Chapter Sample"}
                </button>
              )}
            </div>

            {/* Signature Author Quote */}
            <blockquote className="max-w-xl border-l-2 border-[#DFD1BE] pl-4 font-literary text-base italic leading-relaxed text-[#4E463F] sm:text-lg">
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
            </blockquote>
          </div>

          {/* Right: Editorial Spotlight Pairing Debut Release & Author Portrait */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-4 shadow-[0_20px_50px_-24px_rgba(31,27,24,0.2)] sm:p-5">
              {/* Main Author Portrait */}
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F4ECE0]">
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

              {/* Debut Book Spotlight Strip Anchored Cleanly Below Portrait */}
              {featuredBook && activeEdition && (
                <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0] p-3">
                  <Link
                    href={`/books/${featuredBook.slug}`}
                    className="relative h-20 w-14 shrink-0 overflow-hidden rounded-r-md rounded-l-[2px] border border-[#DFD1BE] shadow-sm transition hover:scale-105"
                  >
                    <SmartImage
                      src={activeEdition.frontCoverUrl}
                      alt={activeEdition.title}
                      fill
                      sizes="56px"
                      priority
                      className="object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#2E6F5E] uppercase">
                      {locale === "hi"
                        ? "प्रकाशित कृति · EN & हिंदी"
                        : "Published Debut · EN & हिंदी"}
                    </p>
                    <Link
                      href={`/books/${featuredBook.slug}`}
                      className="mt-0.5 block truncate font-literary text-lg font-semibold text-[#1F1B18] hover:text-[#C2592B]"
                    >
                      {activeEdition.title}
                    </Link>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px]">
                      <a
                        href="#featured-book"
                        className="font-semibold text-[#C2592B] hover:underline"
                      >
                        {locale === "hi" ? "पुस्तक खरीदें →" : "Where to Buy →"}
                      </a>
                      {featuredBook.editions.hi.enabled && (
                        <button
                          type="button"
                          onClick={() =>
                            setFeaturedEditionLang((prev) =>
                              prev === "en" ? "hi" : "en"
                            )
                          }
                          className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] px-2 py-0.5 text-[10px] font-medium text-[#4E463F] hover:border-[#C2592B]"
                        >
                          {featuredEditionLang === "en" ? "View हिंदी" : "View EN"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. READER PRAISE / CRITICAL CREDIBILITY STRIP */}
      {reviews.length > 0 && (
        <section className="border-b border-[#DFD1BE] bg-[#FFFDF9] py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A6F64] uppercase">
                <EditableCopy
                  copyKey="home.reviewsEyebrow"
                  fallbackEn={tEn.home.reviewsEyebrow}
                  fallbackHi={tHi.home.reviewsEyebrow}
                  label="Reviews Eyebrow"
                />
              </p>
              <span className="text-xs font-medium text-[#9E3B52]">
                <EditableCopy
                  copyKey="home.reviewsHeading"
                  fallbackEn={tEn.home.reviewsHeading}
                  fallbackHi={tHi.home.reviewsHeading}
                  label="Reviews Heading"
                />
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3 md:gap-8">
              {reviews.slice(0, 3).map((rev) => (
                <div
                  key={rev.id}
                  className="flex flex-col justify-between border-l-2 border-[#DFD1BE] pl-4"
                >
                  <p className="font-literary text-base italic leading-relaxed text-[#2C2520] sm:text-lg">
                    <Quote className="mr-1.5 inline h-3.5 w-3.5 text-[#C2592B]" />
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
                  </p>
                  <p className="mt-3 text-[11px] font-semibold tracking-wider text-[#7A6F64] uppercase">
                    —{" "}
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
                    />{" "}
                    ·{" "}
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
                    />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. COMPLETE BOOKS SHOWCASE (Published Flagship + Upcoming Books) */}
      {featuredBook && activeEdition && (
        <section
          id="featured-book"
          className="border-b border-[#DFD1BE] bg-[#FBF7F0] py-14 sm:py-18 lg:py-22"
        >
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFD1BE] bg-[#FFFDF9] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#1F1B18] uppercase transition hover:border-[#C2592B] hover:text-[#C2592B]"
                >
                  <span>{t.home.exploreAllBooks}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Flagship Published Book Card */}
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
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase">
                      <Sparkles className="h-3 w-3" />
                      <span>
                        {featuredBook.status === "published"
                          ? t.home.publishedBadge
                          : t.home.comingSoonBadge}
                      </span>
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

                  {/* Book Metadata Specification Strip */}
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

                  {/* Direct Purchase & Preview Options */}
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      {activeEdition.amazonUrl && (
                        <a
                          href={activeEdition.amazonUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase"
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
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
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
                      {activeEdition.sampleExcerpt && (
                        <button
                          type="button"
                          onClick={() => setExcerptOpen(true)}
                          className="inline-flex items-center gap-2 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#9E3B52] uppercase transition hover:bg-[#9E3B52] hover:text-white"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>{t.book.previewExcerpt}</span>
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-1 text-xs">
                      <Link
                        href={`/books/${featuredBook.slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold tracking-[0.14em] text-[#C2592B] uppercase underline-offset-4 hover:underline"
                      >
                        <span>{t.book.viewBookPage}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/contact?type=signed_copy&book=${encodeURIComponent(
                          activeEdition.title
                        )}`}
                        className="font-semibold tracking-[0.12em] text-[#4E463F] uppercase underline-offset-4 hover:text-[#1F1B18] hover:underline"
                      >
                        {t.book.requestSignedCopy}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Forthcoming Books Directly Paired Underneath */}
            {upcomingBooks.length > 0 && (
              <div className="mt-10">
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9E3B52] uppercase">
                      <EditableCopy
                        copyKey="home.upcomingEyebrow"
                        fallbackEn={tEn.home.upcomingEyebrow}
                        fallbackHi={tHi.home.upcomingEyebrow}
                        label="Upcoming Eyebrow"
                      />
                    </p>
                    <h3 className="mt-1 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                      <EditableCopy
                        copyKey="home.upcomingHeading"
                        fallbackEn={tEn.home.upcomingHeading}
                        fallbackHi={tHi.home.upcomingHeading}
                        label="Upcoming Heading"
                      />
                    </h3>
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
                        <div className="flex flex-1 flex-col justify-between space-y-3">
                          <div>
                            <span className="inline-block rounded-full border border-[#9E3B52]/25 bg-[#FCEEF2] px-3 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#9E3B52] uppercase">
                              {t.home.comingSoonBadge} · {ed.publicationDate}
                            </span>
                            <h4 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18]">
                              {ed.title}
                            </h4>
                            <p className="mt-1 font-literary text-base italic text-[#C2592B]">
                              {ed.subtitle}
                            </p>
                            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4E463F]">
                              {ed.description}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center justify-center gap-3 pt-1 sm:justify-start">
                            <Link
                              href={`/books/${book.slug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#C2592B] uppercase underline-offset-4 hover:underline"
                            >
                              <span>
                                {locale === "hi"
                                  ? "प्रतीक्षा सूची व विवरण देखें"
                                  : "Join Waitlist & View Book"}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            {book.slug === "the-missing-chapters" && (
                              <Link
                                href="/behind-the-pages"
                                className="inline-flex items-center gap-1 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-3 py-1 text-[11px] font-semibold text-[#2B4C7E] transition hover:bg-[#2B4C7E] hover:text-white"
                              >
                                <span>
                                  {locale === "hi"
                                    ? "पन्नों के पीछे देखें"
                                    : "Behind the Pages"}
                                </span>
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            )}
                            <BookInlineEditorButton
                              book={book}
                              onSaved={(saved) =>
                                setBooks((prev) =>
                                  prev.map((b) =>
                                    b.id === saved.id ? saved : b
                                  )
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Compact Behind the Pages & Letters Between the Pages Spotlight */}
                <div className="mt-10">
                  <BehindThePagesSection
                    settings={activeSettings}
                    compact
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. NEWSLETTER LEAD CAPTURE (High-Clarity Author Dispatch Band) */}
      <section className="border-b border-[#DFD1BE] bg-[#F4ECE0] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#DFD1BE] border-t-4 border-t-[#C2592B] bg-[#FFFDF9] p-7 shadow-xs sm:p-10">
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
                <h2 className="mt-2 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                  <EditableCopy
                    copyKey="home.newsletterHeading"
                    fallbackEn={tEn.home.newsletterHeading}
                    fallbackHi={tHi.home.newsletterHeading}
                    label="Newsletter Heading"
                  />
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4E463F]">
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

      {/* 5. START READING FREE — INTERACTIVE READING ROOM HUB */}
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

            <div className="flex flex-wrap items-center gap-3 self-start">
              {/* Interactive On-Page Language Switcher for Reading Room */}
              <div className="inline-flex rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-1 text-xs">
                {(
                  [
                    { id: "all", label: locale === "hi" ? "सभी" : "All" },
                    { id: "en", label: "English" },
                    { id: "hi", label: "हिंदी" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStoryFilter(item.id)}
                    className={`rounded-full px-3.5 py-1.5 transition ${
                      storyFilter === item.id
                        ? "bg-[#1F1B18] font-semibold text-[#FFFDF9]"
                        : "text-[#4E463F] hover:text-[#1F1B18]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <Link
                href="/stories"
                className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#FFFDF9] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
              >
                <span>{t.home.enterReadingRoom}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Direct Category Jumps */}
          <div className="no-scrollbar -mx-4 mb-9 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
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

      {/* 6. AUTHOR PERSONA & CONCISE JOURNEY ARC */}
      <section className="border-b border-[#DFD1BE] bg-[#FBF7F0] py-14 sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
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
              <p className="mt-4 text-base leading-[1.88] text-[#4E463F]">
                <EditableBilingual
                  value={activeSettings.shortBio}
                  label="Short Author Introduction"
                  multiline
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, shortBio: next });
                  }}
                />
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C2592B]/35 bg-[#FFFDF9] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
                >
                  <span>{t.home.readMyStory}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#2E6F5E] uppercase underline-offset-4 hover:underline"
                >
                  <span>{t.home.discoverJourney}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* 4-Milestone Compact Literary Timeline */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {journey.slice(0, 4).map((step) => (
                <div
                  key={step.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-5 sm:p-6"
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
                    <h3 className="mt-2.5 font-literary text-xl font-semibold text-[#1F1B18]">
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
        </div>
      </section>

      {/* 7. PUBLISHER & DIRECT CONTACT / SIGNED COPIES INVITATION */}
      <section className="bg-[#FFFDF9] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD1BE] bg-[#FBF7F0] p-8 sm:p-10">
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

          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD1BE] bg-[#FBF7F0] p-8 sm:p-10">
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
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <Link
                  href="/contact?type=signed_copy"
                  className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] px-3.5 py-1.5 font-medium text-[#4E463F] transition hover:border-[#C2592B] hover:text-[#C2592B]"
                >
                  {t.contact.enquiryTypes.signed_copy}
                </Link>
                <Link
                  href="/contact?type=publisher_media"
                  className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] px-3.5 py-1.5 font-medium text-[#4E463F] transition hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
                >
                  {t.contact.enquiryTypes.publisher_media}
                </Link>
                <Link
                  href="/contact?type=speaking"
                  className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] px-3.5 py-1.5 font-medium text-[#4E463F] transition hover:border-[#2E6F5E] hover:text-[#2E6F5E]"
                >
                  {t.contact.enquiryTypes.speaking}
                </Link>
              </div>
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
