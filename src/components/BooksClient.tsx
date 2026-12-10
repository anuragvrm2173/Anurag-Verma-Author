"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShoppingBag } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { BookCoverCard } from "./BookCoverCard";
import { Reveal } from "./Reveal";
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

  if (initialBooks !== prevBooks) {
    setPrevBooks(initialBooks);
    setBooks(initialBooks);
  }

  const filtered = books.filter((b) =>
    filter === "all" ? true : b.status === filter
  );

  return (
    <div className="cinematic-vignette py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#D4C5A5]/15 pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
                02 · {t.nav.books}
              </p>
              <h1 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-6xl">
                <EditableCopy
                  copyKey="books.title"
                  fallbackEn={UI_COPY.en.book.allBooksTitle}
                  fallbackHi={UI_COPY.hi.book.allBooksTitle}
                  label="Books Page Title"
                />
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-[#F1EBDD]/75 sm:text-base">
                <EditableCopy
                  copyKey="books.subtitle"
                  fallbackEn={UI_COPY.en.book.allBooksSubtitle}
                  fallbackHi={UI_COPY.hi.book.allBooksSubtitle}
                  label="Books Page Subtitle"
                  multiline
                />
              </p>
            </div>

            <div className="inline-flex self-start rounded-full border border-[#D4C5A5]/25 bg-[#292725]/60 p-1 text-xs">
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
                        ? "bg-[#D4C5A5] font-medium text-[#151515]"
                        : "text-[#F1EBDD]/75 hover:text-[#F1EBDD]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 space-y-12">
          {filtered.map((book, idx) => {
            const ed =
              locale === "hi" && book.editions.hi.enabled
                ? book.editions.hi
                : book.editions.en;
            return (
              <Reveal key={book.id} delay={idx * 80}>
                <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/35 p-6 sm:p-10">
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
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-full border border-[#D4C5A5]/40 bg-[#D4C5A5]/10 px-3.5 py-1 text-[11px] tracking-[0.18em] text-[#D4C5A5] uppercase">
                            {book.status === "published"
                              ? t.home.publishedBadge
                              : t.home.comingSoonBadge}
                          </span>
                          {book.editions.en.enabled && (
                            <span className="rounded-full border border-[#F1EBDD]/15 px-3 py-1 text-[11px] text-[#F1EBDD]/75">
                              English
                            </span>
                          )}
                          {book.editions.hi.enabled && (
                            <span className="rounded-full border border-[#F1EBDD]/15 px-3 py-1 text-[11px] text-[#F1EBDD]/75">
                              हिंदी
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
                        <p className="text-xs tracking-[0.18em] text-[#D4C5A5]/80 uppercase">
                          {pickText(book.genre, locale)}
                        </p>
                        <h2 className="mt-1.5 font-literary text-3xl text-[#F1EBDD] sm:text-4xl">
                          {ed.title}
                        </h2>
                        <p className="mt-1 font-literary text-lg italic text-[#D4C5A5]">
                          {ed.subtitle}
                        </p>
                      </div>

                      <p className="text-sm leading-[1.85] text-[#F1EBDD]/80 sm:text-base">
                        {ed.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Link
                          href={`/books/${book.slug}`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
                        >
                          <span>{t.book.viewBookPage}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        {book.status === "published" && ed.amazonUrl && (
                          <a
                            href={ed.amazonUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/35 px-5 py-3 text-xs tracking-[0.14em] text-[#F1EBDD] uppercase transition hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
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
                            className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/35 px-5 py-3 text-xs tracking-[0.14em] text-[#F1EBDD] uppercase transition hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                          >
                            <span>{t.book.buyFlipkart}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
