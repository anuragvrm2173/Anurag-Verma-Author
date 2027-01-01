"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Building2,
  ExternalLink,
  Feather,
  Maximize2,
  Quote,
  ShoppingBag,
  X,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { BookCoverCard } from "./BookCoverCard";
import { NewsletterForm } from "./NewsletterForm";
import { AudioReadingPlayer } from "./AudioReadingPlayer";
import { QuoteCardButton } from "./QuoteCardModal";
import { EditableBilingual, EditableText } from "./inline/EditableText";
import { BookInlineEditorButton } from "./inline/BookInlineModal";
import { BehindThePagesSection } from "./BehindThePagesSection";
import { SmartImage } from "./SmartImage";
import { useDialogA11y } from "@/lib/useDialogA11y";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { Book, Locale, ReaderReview, SiteSettings } from "@/lib/types";

export function BookDetailClient({
  book: initialBook,
  settings: initialSettings,
  reviews,
}: {
  book: Book;
  settings: SiteSettings;
  reviews: ReaderReview[];
}) {
  const { locale } = useLocale();
  const { settings, saveBook } = useAdminEdit();
  const activeSettings = settings || initialSettings;
  const t = UI_COPY[locale];

  const [book, setBook] = useState<Book>(initialBook);
  const [prevBook, setPrevBook] = useState<Book>(initialBook);
  const [editionLang, setEditionLang] = useState<Locale>(
    locale === "hi" && initialBook.editions.hi.enabled ? "hi" : "en"
  );
  const [excerptOpen, setExcerptOpen] = useState(false);
  const [spreadOpen, setSpreadOpen] = useState(false);
  const excerptDialogRef = useDialogA11y(excerptOpen, () =>
    setExcerptOpen(false)
  );
  const spreadDialogRef = useDialogA11y(spreadOpen, () => setSpreadOpen(false));

  if (initialBook !== prevBook) {
    setPrevBook(initialBook);
    setBook(initialBook);
  }

  const edition =
    editionLang === "hi" && book.editions.hi.enabled
      ? book.editions.hi
      : book.editions.en;

  async function updateEditionField(
    field: keyof typeof edition,
    value: string
  ) {
    const updated: Book = {
      ...book,
      editions: {
        ...book.editions,
        [edition.language]: {
          ...edition,
          [field]: value,
        },
      },
    };
    const saved = await saveBook(updated);
    if (saved) setBook(saved);
  }

  return (
    <div className="cinematic-vignette py-10 text-[#1F1B18] sm:py-14 md:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/books"
            className="inline-flex items-center text-xs font-semibold tracking-[0.18em] text-[#C2592B] uppercase hover:underline"
          >
            {t.book.backToBooks}
          </Link>
          <BookInlineEditorButton
            book={book}
            onSaved={(saved) => setBook(saved)}
          />
        </div>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
          <div className="flex flex-col items-center gap-3 lg:sticky lg:top-28 lg:col-span-5">
            <BookCoverCard
              edition={edition}
              authorName={pickText(activeSettings.authorName, locale)}
              status={book.status}
              publisherName={edition.publisherName || book.publisherName}
              locale={locale}
              size="lg"
            />
            {edition.spreadCoverUrl && (
              <button
                type="button"
                onClick={() => setSpreadOpen(true)}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#2B4C7E] uppercase hover:underline"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{t.book.viewFullSpread}</span>
              </button>
            )}
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span
                className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase ${
                  book.status === "published"
                    ? "bg-[#EAF6F1] text-[#2E6F5E]"
                    : "bg-[#FFF1E6] text-[#C2592B]"
                }`}
              >
                {book.status === "published"
                  ? t.home.publishedBadge
                  : t.home.comingSoonBadge}
              </span>

              <div className="inline-flex rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setEditionLang("en")}
                  className={`rounded-full px-4 py-1.5 transition ${
                    editionLang === "en"
                      ? "bg-[#2B4C7E] font-semibold text-white shadow-sm"
                      : "text-[#4E463F] hover:text-[#1F1B18]"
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
              <p className="inline-block rounded-full bg-[#FCEEF2] px-3 py-0.5 text-xs font-semibold tracking-[0.18em] text-[#9E3B52] uppercase">
                <EditableBilingual
                  value={book.genre}
                  label="Book Genre"
                  onSave={async (next) => {
                    const saved = await saveBook({ ...book, genre: next });
                    if (saved) setBook(saved);
                  }}
                />
              </p>
              <h1 className="mt-2.5 font-literary text-4xl leading-tight font-semibold text-[#1F1B18] sm:text-5xl">
                <EditableText
                  value={edition.title}
                  label="Book Title"
                  onSave={(next) => updateEditionField("title", next)}
                />
              </h1>
              <p className="mt-2 font-literary text-xl italic text-[#C2592B]">
                <EditableText
                  value={edition.subtitle}
                  label="Book Subtitle"
                  onSave={(next) => updateEditionField("subtitle", next)}
                />
              </p>
            </div>

            <p className="text-base leading-[1.9] text-[#4E463F]">
              <EditableText
                value={edition.description}
                label="Book Description"
                multiline
                onSave={(next) => updateEditionField("description", next)}
              />
            </p>

            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#DFD1BE] bg-white p-6 text-xs shadow-xs sm:grid-cols-3">
              <div>
                <p className="font-semibold text-[#7A6F64] uppercase">
                  {t.book.genreLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1F1B18]">
                  {pickText(book.genre, locale)}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#7A6F64] uppercase">
                  {t.book.publisherLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1F1B18]">
                  <EditableText
                    value={edition.publisherName || book.publisherName}
                    label="Publisher Name"
                    onSave={async (next) => {
                      if (edition.publisherName !== undefined) {
                        await updateEditionField("publisherName", next);
                      } else {
                        const saved = await saveBook({
                          ...book,
                          publisherName: next,
                        });
                        if (saved) setBook(saved);
                      }
                    }}
                  />
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#7A6F64] uppercase">
                  {t.book.releaseLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1F1B18]">
                  <EditableText
                    value={edition.publicationDate}
                    label="Publication Date"
                    onSave={(next) =>
                      updateEditionField("publicationDate", next)
                    }
                  />
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#7A6F64] uppercase">
                  {t.book.isbnLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1F1B18]">
                  <EditableText
                    value={edition.isbn}
                    label="ISBN"
                    onSave={(next) => updateEditionField("isbn", next)}
                  />
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#7A6F64] uppercase">
                  {t.book.pagesLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1F1B18]">
                  <EditableText
                    value={edition.pages}
                    label="Page Count"
                    onSave={(next) => updateEditionField("pages", next)}
                  />
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#7A6F64] uppercase">
                  {t.book.formatLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1F1B18]">
                  <EditableText
                    value={edition.format}
                    label="Book Format"
                    onSave={(next) => updateEditionField("format", next)}
                  />
                  {edition.priceDisplay && (
                    <span className="ml-2 inline-block rounded-full bg-[#EAF6F1] px-2.5 py-0.5 text-xs font-semibold text-[#2E6F5E]">
                      {edition.priceDisplay}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {book.status === "published" ? (
              <div className="flex flex-wrap items-center gap-3.5">
                {edition.amazonUrl && (
                  <a
                    href={edition.amazonUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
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
                    className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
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
                    className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    <span>{t.book.buyPublisher}</span>
                  </a>
                )}
                {edition.sampleExcerpt && (
                  <button
                    type="button"
                    onClick={() => setExcerptOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#9E3B52] uppercase transition hover:bg-[#9E3B52] hover:text-white"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>{t.book.previewExcerpt}</span>
                  </button>
                )}
                <Link
                  href={`/contact?type=signed_copy&book=${encodeURIComponent(
                    edition.title
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFD1BE] bg-white px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#C2592B] uppercase transition hover:border-[#C2592B] hover:bg-[#FFF1E6]"
                >
                  <Feather className="h-3.5 w-3.5" />
                  <span>{t.book.requestSignedCopy}</span>
                </Link>
                <QuoteCardButton
                  defaultQuote={
                    edition.authorNote ||
                    edition.sampleExcerpt ||
                    edition.description
                  }
                  sourceTitle={edition.title}
                  authorName={pickText(activeSettings.authorName, locale)}
                  buttonLabel={t.book.createQuoteCard}
                />
              </div>
            ) : (
              <div className="space-y-4 rounded-2xl border border-[#DFD1BE] bg-gradient-to-br from-[#FFF6EB] to-white p-6 shadow-xs">
                <p className="text-sm font-medium leading-relaxed text-[#C2592B]">
                  {t.book.comingSoonNote}
                </p>
                <div className="flex flex-wrap gap-3">
                  {edition.sampleExcerpt && (
                    <button
                      type="button"
                      onClick={() => setExcerptOpen(true)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#9E3B52] uppercase transition hover:bg-[#9E3B52] hover:text-white"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{t.book.previewExcerpt}</span>
                    </button>
                  )}
                  <QuoteCardButton
                    defaultQuote={
                      edition.authorNote ||
                      edition.sampleExcerpt ||
                      edition.description
                    }
                    sourceTitle={edition.title}
                    authorName={pickText(activeSettings.authorName, locale)}
                    buttonLabel={t.book.createQuoteCard}
                    compact
                  />
                </div>
                <NewsletterForm
                  compact
                  bookInterest={book.slug}
                  buttonLabel={t.book.notifyRelease}
                />
              </div>
            )}

            <AudioReadingPlayer
              audioUrl={edition.audioUrl}
              title={edition.title}
              onSaveAudio={(nextUrl) => updateEditionField("audioUrl", nextUrl)}
            />

            {edition.authorNote && (
              <div className="rounded-2xl border border-[#E8D7C3] bg-[#FFF8EE] p-7">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                  {t.book.authorsNote}
                </p>
                <p className="mt-3 font-literary text-xl italic leading-relaxed text-[#2C2520]">
                  “
                  <EditableText
                    value={edition.authorNote}
                    label="Author's Note"
                    multiline
                    onSave={(next) => updateEditionField("authorNote", next)}
                  />
                  ”
                </p>
              </div>
            )}

            {reviews.length > 0 && (
              <div className="space-y-4 pt-4">
                <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                  {t.home.reviewsHeading}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="literary-card rounded-xl p-5"
                    >
                      <Quote className="h-4 w-4 text-[#C2592B]" />
                      <p className="mt-2 font-literary text-base italic text-[#2C2520]">
                        “{pickText(rev.quote, locale)}”
                      </p>
                      <p className="mt-3 text-xs font-semibold text-[#2B4C7E]">
                        — {rev.readerName}, {rev.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {book.slug === "the-missing-chapters" && (
          <BehindThePagesSection settings={activeSettings} />
        )}
      </div>

      {excerptOpen && (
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
                <h3 className="mt-1 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                  {edition.title}
                </h3>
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
              {edition.sampleExcerpt.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {spreadOpen && edition.spreadCoverUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.book.viewFullSpread}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/55 p-4 backdrop-blur-sm"
          onClick={() => setSpreadOpen(false)}
        >
          <div
            ref={spreadDialogRef}
            tabIndex={-1}
            className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C2592B] uppercase">
                {edition.title} — {t.book.viewFullSpread}
              </p>
              <button
                type="button"
                onClick={() => setSpreadOpen(false)}
                className="rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1.5 text-[#4E463F] hover:text-[#C2592B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <SmartImage
              src={edition.spreadCoverUrl}
              alt={`${edition.title} Full Cover Spread`}
              width={1200}
              height={850}
              className="max-h-[78vh] w-full rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
