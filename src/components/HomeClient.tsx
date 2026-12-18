"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  Compass,
  ExternalLink,
  Feather,
  Heart,
  Mail,
  Quote,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { BookCoverCard } from "./BookCoverCard";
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

const CATEGORY_PALETTE: Record<
  StoryCategory,
  { badgeBg: string; badgeText: string; topBar: string; border: string }
> = {
  short_stories: {
    badgeBg: "bg-[#EEF4FC]",
    badgeText: "text-[#2B4C7E]",
    topBar: "from-[#2B4C7E] to-[#4F7AC0]",
    border: "border-[#2B4C7E]/25",
  },
  emotional_writings: {
    badgeBg: "bg-[#FCEEF2]",
    badgeText: "text-[#9E3B52]",
    topBar: "from-[#9E3B52] to-[#D15B78]",
    border: "border-[#9E3B52]/25",
  },
  life_relationships: {
    badgeBg: "bg-[#FFF1E6]",
    badgeText: "text-[#C2592B]",
    topBar: "from-[#C2592B] to-[#E08A48]",
    border: "border-[#C2592B]/25",
  },
  poetry_shayari: {
    badgeBg: "bg-[#F5EEFA]",
    badgeText: "text-[#7A3E8F]",
    topBar: "from-[#7A3E8F] to-[#A65EBF]",
    border: "border-[#7A3E8F]/25",
  },
  reflections: {
    badgeBg: "bg-[#EAF6F1]",
    badgeText: "text-[#2E6F5E]",
    topBar: "from-[#2E6F5E] to-[#479982]",
    border: "border-[#2E6F5E]/25",
  },
};

const MILESTONE_ACCENTS = [
  { pill: "bg-[#FFF1E6] text-[#C2592B]", dot: "bg-[#C2592B]" },
  { pill: "bg-[#EEF4FC] text-[#2B4C7E]", dot: "bg-[#2B4C7E]" },
  { pill: "bg-[#EAF6F1] text-[#2E6F5E]", dot: "bg-[#2E6F5E]" },
  { pill: "bg-[#FCEEF2] text-[#9E3B52]", dot: "bg-[#9E3B52]" },
  { pill: "bg-[#FDF6E3] text-[#9B6B16]", dot: "bg-[#B8862D]" },
  { pill: "bg-[#F5EEFA] text-[#7A3E8F]", dot: "bg-[#7A3E8F]" },
];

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
    <div className="cinematic-vignette text-[#1F1B18]">
      {/* SECTION 1 — SUNLIT EDITORIAL HERO BANNER */}
      <section className="relative overflow-hidden border-b border-[#E5DACB]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 65% at 85% 24%, rgba(224, 122, 56, 0.14) 0%, rgba(158, 59, 82, 0.06) 44%, transparent 74%), radial-gradient(ellipse 52% 52% at 10% 80%, rgba(43, 76, 126, 0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:gap-12 sm:px-6 sm:py-14 md:py-18 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="space-y-5 sm:space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C9AD] bg-gradient-to-r from-[#FFF3E8] via-[#FDF6E3] to-[#FCEEF2] px-3.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#9E3B52] uppercase shadow-sm sm:gap-2.5 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.22em]">
              <Feather className="h-3.5 w-3.5 text-[#C2592B]" />
              <EditableBilingual
                value={activeSettings.heroEyebrow}
                label="Hero Eyebrow"
                onSave={async (next) => {
                  await saveSettings({ ...activeSettings, heroEyebrow: next });
                }}
              />
            </div>

            <div className="space-y-3 sm:space-y-3.5">
              <h1 className="font-literary text-[2.35rem] leading-[1.04] font-semibold tracking-[0.04em] text-[#1F1B18] uppercase sm:text-6xl lg:text-[4.35rem]">
                <EditableBilingual
                  value={activeSettings.authorName}
                  label="Author Name"
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, authorName: next });
                  }}
                />
              </h1>
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#C2592B] via-[#D9A441] to-[#2B4C7E] sm:w-24" />
              <p className="pt-0.5 font-literary text-xl font-medium italic leading-snug text-[#C2592B] sm:text-3xl">
                <EditableBilingual
                  value={activeSettings.heroTagline}
                  label="Hero Tagline"
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, heroTagline: next });
                  }}
                />
              </p>
              <p className="max-w-xl text-[15px] leading-relaxed text-[#4E463F] sm:text-lg">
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

            <blockquote className="max-w-xl rounded-r-2xl border border-[#E5DACB] border-l-4 border-l-[#C2592B] bg-white/95 px-4 py-3.5 font-literary text-base italic leading-relaxed text-[#2C2520] shadow-sm sm:px-6 sm:py-4 sm:text-lg">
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
              <footer className="mt-2 font-sans text-[11px] font-semibold not-italic tracking-[0.18em] text-[#9E3B52] uppercase sm:text-xs sm:tracking-[0.2em]">
                — {pickText(activeSettings.authorName, locale)}
              </footer>
            </blockquote>

            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/books"
                className="gold-shimmer-btn inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.18em]"
              >
                <span>{t.hero.exploreBooks}</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
              <Link
                href="/stories"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-4 py-3 text-[11px] font-semibold tracking-[0.12em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
              >
                <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{t.hero.readStories}</span>
              </Link>
              <Link
                href="/about"
                className="col-span-2 py-1.5 text-center text-xs font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase underline-offset-4 transition hover:text-[#C2592B] hover:underline sm:col-span-1 sm:px-3 sm:py-2"
              >
                {t.hero.aboutAuthor}
              </Link>
            </div>

            {/* Sunlit Quick Literary Highlights Strip */}
            <div className="grid grid-cols-3 gap-2 pt-1 sm:max-w-lg sm:gap-3 sm:pt-2">
              <div className="rounded-xl border border-[#E8D7C3] bg-white/90 px-2.5 py-2 shadow-xs sm:px-3.5 sm:py-2.5">
                <p className="font-literary text-lg font-bold text-[#C2592B] sm:text-xl">
                  {books.length}
                </p>
                <p className="text-[9px] font-semibold tracking-wider text-[#6E6359] uppercase sm:text-[10px]">
                  {locale === "hi" ? "पुस्तकें" : "Book Titles"}
                </p>
              </div>
              <div className="rounded-xl border border-[#D4DFEE] bg-white/90 px-2.5 py-2 shadow-xs sm:px-3.5 sm:py-2.5">
                <p className="font-literary text-lg font-bold text-[#2B4C7E] sm:text-xl">
                  {stories.length}+
                </p>
                <p className="text-[9px] font-semibold tracking-wider text-[#6E6359] uppercase sm:text-[10px]">
                  {locale === "hi" ? "कहानियाँ व लेख" : "Stories & Notes"}
                </p>
              </div>
              <div className="rounded-xl border border-[#CCE4DB] bg-white/90 px-2.5 py-2 shadow-xs sm:px-3.5 sm:py-2.5">
                <p className="font-literary text-lg font-bold text-[#2E6F5E] sm:text-xl">
                  EN · हिं
                </p>
                <p className="text-[9px] font-semibold tracking-wider text-[#6E6359] uppercase sm:text-[10px]">
                  {locale === "hi" ? "द्विभाषी संसार" : "Bilingual Editions"}
                </p>
              </div>
            </div>
          </div>

          {/* Author Portrait + Side-by-Side EN & HI Book Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md space-y-4">
              <div className="amber-halo pointer-events-none absolute -inset-8 rounded-full" />
              <div className="relative overflow-hidden rounded-2xl border border-[#E5DACB] bg-white p-2.5 shadow-[0_20px_50px_-20px_rgba(45,32,18,0.2)]">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-gradient-to-b from-[#FFF4E8] via-[#FCEEF2] to-[#EEF4FC]">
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
                <div className="mt-2 rounded-lg bg-[#FFF9F2] px-4 py-2.5 text-center">
                  <p className="text-[11px] font-medium tracking-wide text-[#7A6F64]">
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
                <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:gap-3.5">
                  <Link
                    href={`/books/${featuredBook.slug}`}
                    className="group flex items-center gap-2 rounded-xl border border-[#D4DFEE] bg-white p-2 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#2B4C7E] hover:shadow-md sm:gap-3 sm:p-2.5"
                  >
                    <SmartImage
                      src={featuredBook.editions.en.frontCoverUrl}
                      alt={featuredBook.editions.en.title}
                      width={56}
                      height={80}
                      priority
                      className="h-16 w-11 shrink-0 rounded-r rounded-l-[2px] border border-[#E5DACB] object-cover shadow-sm transition duration-200 group-hover:scale-105 sm:h-20 sm:w-14"
                    />
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-[#EEF4FC] px-1.5 py-0.5 text-[8px] font-semibold tracking-[0.06em] text-[#2B4C7E] uppercase sm:px-2 sm:text-[9px] sm:tracking-[0.14em]">
                        English Edition
                      </span>
                      <p className="mt-1 line-clamp-2 font-literary text-xs font-semibold leading-tight text-[#1F1B18] sm:text-sm">
                        {featuredBook.editions.en.title}
                      </p>
                    </div>
                  </Link>

                  {featuredBook.editions.hi.enabled && (
                    <Link
                      href={`/books/${featuredBook.slug}`}
                      className="group flex items-center gap-2 rounded-xl border border-[#F0C8AE] bg-gradient-to-br from-[#FFF4EC] to-white p-2 shadow-md transition duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:border-[#C2592B] hover:shadow-[0_18px_35px_-12px_rgba(194,89,43,0.32)] sm:gap-3 sm:p-2.5"
                    >
                      <SmartImage
                        src={featuredBook.editions.hi.frontCoverUrl}
                        alt={featuredBook.editions.hi.title}
                        width={56}
                        height={80}
                        priority
                        className="h-16 w-11 shrink-0 rounded-r rounded-l-[2px] border border-[#E8C5A5] object-cover shadow-sm transition duration-300 group-hover:rotate-2 group-hover:scale-110 sm:h-20 sm:w-14"
                      />
                      <div className="min-w-0">
                        <span className="inline-block rounded-full bg-[#FFF1E6] px-1.5 py-0.5 text-[8px] font-semibold tracking-[0.06em] text-[#C2592B] uppercase sm:px-2 sm:text-[9px] sm:tracking-[0.14em]">
                          हिंदी Edition
                        </span>
                        <p className="mt-1 line-clamp-2 font-literary text-xs font-semibold leading-tight text-[#1F1B18] sm:text-sm">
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

      {/* COLOURFUL LITERARY THEMES STRIP */}
      <section className="border-b border-[#E5DACB] bg-[#FFFDF9] py-4 sm:py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#7A6F64] uppercase sm:text-xs sm:tracking-[0.2em]">
            <Compass className="h-4 w-4 text-[#C2592B]" />
            <span>
              {locale === "hi"
                ? "लेखन की विधाएँ"
                : "Explore by Mood & Genre"}
            </span>
          </div>
          <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0">
            {categoryList.map((cat) => {
              const palette = CATEGORY_PALETTE[cat];
              return (
                <Link
                  key={cat}
                  href={`/stories?category=${cat}`}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border ${palette.border} ${palette.badgeBg} px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${palette.badgeText} transition hover:-translate-y-0.5 hover:shadow-sm sm:px-4`}
                >
                  <Heart className="h-3 w-3 opacity-75" />
                  <span>{STORY_CATEGORIES[cat][locale]}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2 — A LITTLE ABOUT ME */}
      <section className="border-b border-[#E5DACB] bg-gradient-to-b from-[#F4ECE0]/70 to-[#FBF7F0] py-12 sm:py-18 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#DFD1BE] bg-white p-7 shadow-sm">
                <div className="mb-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-[#C2592B] via-[#D9A441] to-[#2E6F5E]" />
                <p className="text-xs font-semibold tracking-[0.24em] text-[#C2592B] uppercase">
                  <EditableCopy
                    copyKey="home.aboutEyebrow"
                    fallbackEn={tEn.home.aboutEyebrow}
                    fallbackHi={tHi.home.aboutEyebrow}
                    label="About Section Eyebrow"
                  />
                </p>
                <h2 className="mt-2.5 font-literary text-3xl leading-tight font-semibold text-[#1F1B18] sm:text-4xl">
                  <EditableCopy
                    copyKey="home.aboutHeading"
                    fallbackEn={tEn.home.aboutHeading}
                    fallbackHi={tHi.home.aboutHeading}
                    label="About Section Heading"
                  />
                </h2>
                <p className="mt-4 text-xs leading-relaxed text-[#7A6F64]">
                  {locale === "hi"
                    ? "सिकंदरपुर की गलियों से लखनऊ और साहित्य की दुनिया तक — प्रेम, स्मृतियों और अनकहे पलों की कहानियाँ।"
                    : "Rooted in Sikanderpur and Lucknow — preserving unspoken emotions, memories, and human bonds on paper."}
                </p>
              </div>
            </div>

            <div className="space-y-6 md:col-span-7">
              <p className="text-base leading-[1.88] text-[#3B332C] sm:text-lg">
                <EditableBilingual
                  value={activeSettings.shortBio}
                  label="Short Author Introduction"
                  multiline
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, shortBio: next });
                  }}
                />
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C2592B]/35 bg-[#FFF1E6] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
                >
                  <span>{t.home.readMyStory}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E]/35 bg-[#EAF6F1] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
                >
                  <span>{t.home.discoverJourney}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — FEATURED PUBLISHED BOOK */}
      {featuredBook && activeEdition && (
        <section className="border-b border-[#E5DACB] bg-[#FFFDF9] py-14 sm:py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.26em] text-[#2B4C7E] uppercase">
                  <EditableCopy
                    copyKey="home.booksEyebrow"
                    fallbackEn={tEn.home.booksEyebrow}
                    fallbackHi={tHi.home.booksEyebrow}
                    label="Books Section Eyebrow"
                  />
                </p>
                <h2 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-5xl">
                  <EditableCopy
                    copyKey="home.booksHeading"
                    fallbackEn={tEn.home.booksHeading}
                    fallbackHi={tHi.home.booksHeading}
                    label="Books Section Heading"
                  />
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C534A] sm:text-base">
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFD1BE] bg-[#F4ECE0] px-5 py-2 text-xs font-semibold tracking-[0.16em] text-[#1F1B18] uppercase transition hover:border-[#C2592B] hover:text-[#C2592B]"
                >
                  <span>{t.home.exploreAllBooks}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[#DFD1BE] bg-gradient-to-br from-[#FFF6EA] via-white to-[#EEF4FC]/60 p-6 shadow-[0_20px_50px_-24px_rgba(45,32,18,0.18)] sm:p-10 lg:p-14">
              <div className="grid items-center gap-12 lg:grid-cols-12">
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
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#2E6F5E] uppercase">
                      <Sparkles className="h-3 w-3" />
                      <span>
                        {featuredBook.status === "published"
                          ? t.home.publishedBadge
                          : t.home.comingSoonBadge}
                      </span>
                    </span>

                    <div className="inline-flex rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1 text-xs">
                      <button
                        type="button"
                        onClick={() => setFeaturedEditionLang("en")}
                        className={`rounded-full px-3.5 py-1 transition ${
                          featuredEditionLang === "en"
                            ? "bg-[#2B4C7E] font-semibold text-white shadow-sm"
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
                              ? "bg-[#C2592B] font-semibold text-white shadow-sm"
                              : "text-[#4E463F] hover:text-[#1F1B18]"
                          }`}
                        >
                          {t.book.hindiEdition}
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="inline-block rounded-full bg-[#FCEEF2] px-3 py-0.5 text-[11px] font-semibold tracking-[0.16em] text-[#9E3B52] uppercase">
                      {pickText(featuredBook.genre, locale)}
                    </span>
                    <h3 className="mt-2.5 font-literary text-3xl leading-tight font-semibold text-[#1F1B18] sm:text-4xl lg:text-5xl">
                      {activeEdition.title}
                    </h3>
                    <p className="mt-2 font-literary text-lg italic text-[#C2592B] sm:text-xl">
                      {activeEdition.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-[1.85] text-[#4E463F] sm:text-base">
                    {activeEdition.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                    <div className="rounded-xl border border-[#E8DDCE] bg-[#FBF7F0] p-3">
                      <p className="font-semibold text-[#7A6F64] uppercase">
                        {t.book.publisherLabel}
                      </p>
                      <p className="mt-1 font-medium text-[#1F1B18]">
                        {activeEdition.publisherName ||
                          featuredBook.publisherName}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E8DDCE] bg-[#FBF7F0] p-3">
                      <p className="font-semibold text-[#7A6F64] uppercase">
                        {t.book.releaseLabel}
                      </p>
                      <p className="mt-1 font-medium text-[#1F1B18]">
                        {activeEdition.publicationDate}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E8DDCE] bg-[#FBF7F0] p-3">
                      <p className="font-semibold text-[#7A6F64] uppercase">
                        {t.book.isbnLabel}
                      </p>
                      <p className="mt-1 font-medium text-[#1F1B18]">
                        {activeEdition.isbn}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E8DDCE] bg-[#FBF7F0] p-3">
                      <p className="font-semibold text-[#7A6F64] uppercase">
                        {t.book.formatLabel}
                      </p>
                      <p className="mt-1 font-medium text-[#1F1B18]">
                        {activeEdition.format}
                        {activeEdition.priceDisplay && (
                          <span className="ml-2 inline-block rounded-full bg-[#EAF6F1] px-2 py-0.5 text-[10px] font-semibold text-[#2E6F5E]">
                            {activeEdition.priceDisplay}
                          </span>
                        )}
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
                        className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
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
                        className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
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
                        className="inline-flex items-center gap-2 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#9E3B52] uppercase transition hover:bg-[#9E3B52] hover:text-white"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{t.book.previewExcerpt}</span>
                      </button>
                    )}
                    <Link
                      href={`/books/${featuredBook.slug}`}
                      className="flex w-full items-center justify-center gap-1.5 pt-1 text-xs font-semibold tracking-[0.16em] text-[#C2592B] uppercase hover:underline sm:ml-auto sm:w-auto sm:justify-start sm:pt-0"
                    >
                      <span>{t.book.viewBookPage}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4 — TWO UPCOMING BOOKS */}
      {upcomingBooks.length > 0 && (
        <section className="border-b border-[#E5DACB] bg-[#F4ECE0]/70 py-14 sm:py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-9 text-center sm:mb-12">
              <p className="text-xs font-semibold tracking-[0.26em] text-[#9E3B52] uppercase">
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

            <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
              {upcomingBooks.map((book, idx) => {
                const ed =
                  locale === "hi" && book.editions.hi.enabled
                    ? book.editions.hi
                    : book.editions.en;
                const isFirst = idx % 2 === 0;
                return (
                  <div
                    key={book.id}
                    className="literary-card flex h-full flex-col items-center gap-6 overflow-hidden rounded-2xl p-5 text-center sm:flex-row sm:items-center sm:gap-7 sm:p-7 sm:text-left"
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
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase ${
                            isFirst
                              ? "bg-[#FCEEF2] text-[#9E3B52]"
                              : "bg-[#EEF4FC] text-[#2B4C7E]"
                          }`}
                        >
                          {t.home.comingSoonBadge} · {ed.publicationDate}
                        </span>
                        <h3 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                          {ed.title}
                        </h3>
                        <p className="mt-1.5 font-literary text-base italic text-[#C2592B]">
                          {ed.subtitle}
                        </p>
                        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[#4E463F]">
                          {ed.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                        <Link
                          href={`/books/${book.slug}`}
                          className="inline-flex items-center gap-2 rounded-full border border-[#C2592B]/35 bg-[#FFF1E6] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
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

      {/* SECTION 5 — STORIES & THOUGHTS (THE READING ROOM) */}
      <section className="border-b border-[#E5DACB] bg-[#FBF7F0] py-14 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.26em] text-[#2B4C7E] uppercase">
                <EditableCopy
                  copyKey="home.readingRoomEyebrow"
                  fallbackEn={tEn.home.readingRoomEyebrow}
                  fallbackHi={tHi.home.readingRoomEyebrow}
                  label="Reading Room Eyebrow"
                />
              </p>
              <h2 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-5xl">
                <EditableCopy
                  copyKey="home.readingRoomHeading"
                  fallbackEn={tEn.home.readingRoomHeading}
                  fallbackHi={tHi.home.readingRoomHeading}
                  label="Reading Room Heading"
                />
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-[#4E463F] sm:text-base">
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
              className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
            >
              <span>{t.home.enterReadingRoom}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {previewStories.map((story) => {
              const palette =
                CATEGORY_PALETTE[story.category] ??
                CATEGORY_PALETTE.short_stories;
              return (
                <Link
                  key={story.id}
                  href={`/stories/${story.slug}`}
                  className="literary-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7 hover:-translate-y-1"
                >
                  <div
                    className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${palette.topBar}`}
                  />
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
                      <span
                        className={`rounded-full px-3 py-1 ${palette.badgeBg} ${palette.badgeText}`}
                      >
                        {STORY_CATEGORIES[story.category]?.[locale] ??
                          story.category}
                      </span>
                      <span className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-2.5 py-0.5 text-[10px] text-[#5C534A]">
                        {story.language === "hi" ? "हिंदी" : "English"}
                      </span>
                    </div>
                    <h3 className="mt-4 font-literary text-2xl leading-snug font-semibold text-[#1F1B18] transition group-hover:text-[#C2592B] sm:text-3xl">
                      {story.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4E463F]">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E8DDCE] pt-4 text-xs text-[#7A6F64]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#B8862D]" />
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

      {/* SECTION 6 — READER REVIEWS & LITERARY DISPATCH */}
      <section className="border-b border-[#E5DACB] bg-gradient-to-b from-[#F4ECE0]/70 to-[#FFFDF9] py-14 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#9E3B52] uppercase">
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

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.slice(0, 3).map((rev, idx) => {
              const quoteColors = [
                "text-[#C2592B] bg-[#FFF1E6]",
                "text-[#2B4C7E] bg-[#EEF4FC]",
                "text-[#2E6F5E] bg-[#EAF6F1]",
              ];
              const qCol = quoteColors[idx % quoteColors.length];
              return (
                <div
                  key={rev.id}
                  className="literary-card flex h-full flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${qCol}`}
                    >
                      <Quote className="h-4 w-4" />
                    </span>
                    <p className="mt-4 font-literary text-lg italic leading-relaxed text-[#2C2520]">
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
                  <div className="mt-6 border-t border-[#E8DDCE] pt-4 text-xs">
                    <p className="font-semibold tracking-wider text-[#C2592B] uppercase">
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
              );
            })}
          </div>

          {/* Sunlit Newsletter Dispatch Card */}
          <div className="mt-14 rounded-3xl border border-[#E5DACB] bg-gradient-to-br from-[#FFF1E6] via-[#FFFFFF] to-[#EEF4FC] p-8 shadow-sm sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.24em] text-[#C2592B] uppercase">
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

      {/* SECTION 7 — MY JOURNEY TIMELINE PREVIEW */}
      <section className="border-b border-[#E5DACB] bg-[#FFFDF9] py-14 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.26em] text-[#2E6F5E] uppercase">
                <EditableCopy
                  copyKey="home.journeyEyebrow"
                  fallbackEn={tEn.home.journeyEyebrow}
                  fallbackHi={tHi.home.journeyEyebrow}
                  label="Journey Eyebrow"
                />
              </p>
              <h2 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-5xl">
                <EditableCopy
                  copyKey="home.journeyHeading"
                  fallbackEn={tEn.home.journeyHeading}
                  fallbackHi={tHi.home.journeyHeading}
                  label="Journey Heading"
                />
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-[#4E463F] sm:text-base">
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
              className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
            >
              <span>{t.home.discoverJourney}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {journey.slice(0, 6).map((step, idx) => {
              const accent = MILESTONE_ACCENTS[idx % MILESTONE_ACCENTS.length];
              return (
                <div
                  key={step.id}
                  className="literary-card relative h-full rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase ${accent.pill}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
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
                    <span className="rounded-full bg-[#F4ECE0] px-2.5 py-0.5 text-[11px] font-semibold text-[#4E463F]">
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
                  <h3 className="mt-4 font-literary text-2xl font-semibold text-[#1F1B18]">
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
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E463F]">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 & 9 — PUBLISHER & CONTACT */}
      <section className="bg-[#FBF7F0] py-14 sm:py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#2E6F5E]/25 bg-gradient-to-br from-[#EAF6F1]/75 via-white to-[#FBF7F0] p-8 shadow-sm sm:p-10">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-[#2E6F5E] uppercase">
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
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/publisher"
                className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E]/35 bg-[#2E6F5E] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition hover:bg-[#24594b]"
              >
                <span>{t.home.visitPublisher}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#C2592B]/25 bg-gradient-to-br from-[#FFF1E6]/80 via-white to-[#FCEEF2]/45 p-8 shadow-sm sm:p-10">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-[#C2592B] uppercase">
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
              <div className="mt-6 grid grid-cols-1 gap-2.5 text-xs font-medium text-[#4E463F] sm:grid-cols-2">
                <div className="rounded-xl border border-[#E8D7C3] bg-white px-3.5 py-2.5">
                  {t.contact.enquiryTypes.signed_copy}
                </div>
                <div className="rounded-xl border border-[#D4DFEE] bg-white px-3.5 py-2.5">
                  {t.contact.enquiryTypes.speaking}
                </div>
                <div className="rounded-xl border border-[#CCE4DB] bg-white px-3.5 py-2.5">
                  {t.contact.enquiryTypes.collaboration}
                </div>
                <div className="rounded-xl border border-[#EDD1DA] bg-white px-3.5 py-2.5">
                  {t.contact.enquiryTypes.publisher_media}
                </div>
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
              <div className="mt-8 rounded-xl border border-[#E8D7C3] bg-[#FFF6EA] p-5">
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
