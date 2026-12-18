"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShoppingBag } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { BookCoverCard } from "./BookCoverCard";
import { EditableCopy } from "./inline/EditableText";
import { BookInlineEditorButton } from "./inline/BookInlineModal";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { Book, SiteSettings } from "@/lib/types";

export function BooksClient({
  books: initialBooks,
  settings: initialSettings,
}: {
  books: Book[];
  settings: SiteSettings;
}) {
  const { locale } = useLocale();
  const { settings } = useAdminEdit();
  const activeSettings = settings || initialSettings;
  const t = UI_COPY[locale];

  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [prevBooks, setPrevBooks] = useState<Book[]>(initialBooks);
  const [filter, setFilter] = useState<"all" | "published" | "coming_soon">(
    "all"
  );
  const [langFilter, setLangFilter] = useState<"all" | "en" | "hi">("all");
  const [genreFilter, setGenreFilter] = useState<string>("all");

  if (initialBooks !== prevBooks) {
    setPrevBooks(initialBooks);
    setBooks(initialBooks);
  }

  const genres = Array.from(
    new Set(books.map((b) => pickText(b.genre, locale)).filter(Boolean))
  );

  const filtered = books.filter((b) => {
    if (filter !== "all" && b.status !== filter) return false;
    if (langFilter === "en" && !b.editions.en.enabled) return false;
    if (langFilter === "hi" && !b.editions.hi.enabled) return false;
    if (genreFilter !== "all" && pickText(b.genre, locale) !== genreFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="cinematic-vignette py-10 text-[#1F1B18] sm:py-14 md:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5DACB] pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] text-[#2B4C7E] uppercase">
              02 · {t.nav.books}
            </p>
            <h1 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-6xl">
              <EditableCopy
                copyKey="books.title"
                fallbackEn={UI_COPY.en.book.allBooksTitle}
                fallbackHi={UI_COPY.hi.book.allBooksTitle}
                label="Books Page Title"
              />
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-[#4E463F] sm:text-base">
              <EditableCopy
                copyKey="books.subtitle"
                fallbackEn={UI_COPY.en.book.allBooksSubtitle}
                fallbackHi={UI_COPY.hi.book.allBooksSubtitle}
                label="Books Page Subtitle"
                multiline
              />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start">
            <div className="inline-flex rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1 text-xs">
              {(["all", "published", "coming_soon"] as const).map((key) => {
                const label =
                  key === "all"
                    ? t.book.filterAll
                    : key === "published"
                    ? t.book.filterPublished
                    : t.book.filterUpcoming;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`rounded-full px-4 py-1.5 transition ${
                      filter === key
                        ? "bg-[#C2592B] font-semibold text-white shadow-sm"
                        : "text-[#4E463F] hover:text-[#1F1B18]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex rounded-full border border-[#DFD1BE] bg-white p-1 text-xs">
              {(["all", "en", "hi"] as const).map((langKey) => (
                <button
                  key={langKey}
                  type="button"
                  onClick={() => setLangFilter(langKey)}
                  className={`rounded-full px-3.5 py-1.5 transition ${
                    langFilter === langKey
                      ? "bg-[#2B4C7E] font-semibold text-white shadow-xs"
                      : "text-[#4E463F] hover:text-[#1F1B18]"
                  }`}
                >
                  {langKey === "all"
                    ? locale === "hi"
                      ? "सभी भाषाएँ"
                      : "All Editions"
                    : langKey === "en"
                    ? "English"
                    : "हिंदी"}
                </button>
              ))}
            </div>

            {genres.length > 1 && (
              <select
                aria-label={locale === "hi" ? "शैली चुनें" : "Filter by genre"}
                value={genreFilter}
                onChange={(e) => setGenreFilter(e.target.value)}
                className="rounded-full border border-[#DFD1BE] bg-white px-4 py-2 text-xs font-medium text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
              >
                <option value="all">
                  {locale === "hi" ? "सभी शैलियाँ" : "All Genres"}
                </option>
                {genres.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        <div className="mt-14 space-y-12">
          {filtered.map((book) => {
            const ed =
              locale === "hi" && book.editions.hi.enabled
                ? book.editions.hi
                : book.editions.en;
            return (
              <div
                key={book.id}
                className="literary-card rounded-3xl p-5 sm:p-10"
              >
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  <div className="flex justify-center lg:col-span-4">
                    <BookCoverCard
                      edition={ed}
                      authorName={pickText(activeSettings.authorName, locale)}
                      status={book.status}
                      publisherName={book.publisherName}
                      locale={locale}
                      size="md"
                    />
                  </div>

                  <div className="space-y-5 lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase ${
                            book.status === "published"
                              ? "bg-[#EAF6F1] text-[#2E6F5E]"
                              : "bg-[#FFF1E6] text-[#C2592B]"
                          }`}
                        >
                          {book.status === "published"
                            ? t.home.publishedBadge
                            : t.home.comingSoonBadge}
                        </span>
                        {book.editions.en.enabled && (
                          <span className="rounded-full bg-[#EEF4FC] px-3 py-1 text-[11px] font-medium text-[#2B4C7E]">
                            English
                          </span>
                        )}
                        {book.editions.hi.enabled && (
                          <span className="rounded-full bg-[#FCEEF2] px-3 py-1 text-[11px] font-medium text-[#9E3B52]">
                            हिंदी
                          </span>
                        )}
                        {book.status === "published" && ed.priceDisplay && (
                          <span className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-3 py-1 text-[11px] font-semibold text-[#1F1B18]">
                            {ed.priceDisplay}
                          </span>
                        )}
                      </div>
                      <BookInlineEditorButton
                        book={book}
                        onSaved={(saved) =>
                          setBooks((prev) =>
                            prev.map((b) => (b.id === saved.id ? saved : b))
                          )
                        }
                      />
                    </div>

                    <div>
                      <p className="text-xs font-semibold tracking-[0.18em] text-[#9E3B52] uppercase">
                        {pickText(book.genre, locale)}
                      </p>
                      <h2 className="mt-1.5 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
                        {ed.title}
                      </h2>
                      <p className="mt-1 font-literary text-lg italic text-[#C2592B]">
                        {ed.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-[1.85] text-[#4E463F] sm:text-base">
                      {ed.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={`/books/${book.slug}`}
                        className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
                      >
                        <span>{t.book.viewBookPage}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      {book.status === "published" && ed.amazonUrl && (
                        <a
                          href={ed.amazonUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#C2592B]/35 bg-[#FFF1E6] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>{t.book.buyAmazon}</span>
                        </a>
                      )}
                      {book.status === "published" && ed.flipkartUrl && (
                        <a
                          href={ed.flipkartUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
                        >
                          <span>{t.book.buyFlipkart}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="rounded-3xl border border-[#DFD1BE] bg-white p-10 text-center shadow-xs">
              <p className="font-literary text-2xl font-semibold text-[#1F1B18]">
                {locale === "hi"
                  ? "इस फ़िल्टर के लिए कोई पुस्तक नहीं मिली।"
                  : "No books match the selected filters."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter("all");
                  setLangFilter("all");
                  setGenreFilter("all");
                }}
                className="mt-4 rounded-full border border-[#C2592B]/35 bg-[#FFF1E6] px-5 py-2 text-xs font-semibold text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
              >
                {locale === "hi" ? "फ़िल्टर रीसेट करें" : "Reset Filters"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
