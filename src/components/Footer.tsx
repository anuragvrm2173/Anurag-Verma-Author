"use client";

import React from "react";
import Link from "next/link";
import { Mail, BookOpen, Pencil } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { EditableBilingual, EditableText } from "./inline/EditableText";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { Book } from "@/lib/types";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6z" />
    </svg>
  );
}

export function Footer({ books }: { books: Book[] }) {
  const { locale } = useLocale();
  const {
    settings,
    saveSettings,
    isAdmin,
    editMode,
    setEditMode,
    openLoginModal,
  } = useAdminEdit();
  const t = UI_COPY[locale];

  return (
    <footer className="border-t border-[#D4C5A5]/15 bg-[#111110] text-[#F1EBDD]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Author Intro */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/images/av-emblem.jpg"
                alt="Anurag Verma Emblem"
                className="h-11 w-11 rounded-full border border-[#D4C5A5]/40 object-cover"
              />
              <div>
                <p className="font-literary text-2xl tracking-[0.18em] text-[#F1EBDD] uppercase">
                  {pickText(settings.authorName, locale)}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.26em] text-[#D4C5A5] uppercase">
                  {pickText(settings.authorTitle, locale)}
                </p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#F1EBDD]/70">
              <EditableBilingual
                value={settings.heroQuote}
                label="Footer Quote"
                multiline
                onSave={async (next) => {
                  await saveSettings({ ...settings, heroQuote: next });
                }}
              />
            </p>
            <div className="mt-6 flex items-center gap-3">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="rounded-full border border-[#D4C5A5]/25 p-2 text-[#D4C5A5] transition hover:border-[#D4C5A5] hover:bg-[#D4C5A5]/10"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="rounded-full border border-[#D4C5A5]/25 p-2 text-[#D4C5A5] transition hover:border-[#D4C5A5] hover:bg-[#D4C5A5]/10"
                >
                  <YoutubeIcon className="h-4 w-4" />
                </a>
              )}
              {settings.goodreadsUrl && (
                <a
                  href={settings.goodreadsUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Goodreads"
                  className="rounded-full border border-[#D4C5A5]/25 p-2 text-[#D4C5A5] transition hover:border-[#D4C5A5] hover:bg-[#D4C5A5]/10"
                >
                  <BookOpen className="h-4 w-4" />
                </a>
              )}
              {settings.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  aria-label="Email"
                  className="rounded-full border border-[#D4C5A5]/25 p-2 text-[#D4C5A5] transition hover:border-[#D4C5A5] hover:bg-[#D4C5A5]/10"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.2em] text-[#D4C5A5] uppercase">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F1EBDD]/75">
              <li>
                <Link href="/" className="hover:text-[#D4C5A5]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4C5A5]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-[#D4C5A5]">
                  {t.nav.books}
                </Link>
              </li>
              <li>
                <Link href="/stories" className="hover:text-[#D4C5A5]">
                  {t.nav.stories}
                </Link>
              </li>
              <li>
                <Link href="/journey" className="hover:text-[#D4C5A5]">
                  {t.nav.journey}
                </Link>
              </li>
              <li>
                <Link href="/publisher" className="hover:text-[#D4C5A5]">
                  {t.nav.publisher}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4C5A5]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Books */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.2em] text-[#D4C5A5] uppercase">
              {t.footer.booksTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F1EBDD]/75">
              {books.map((book) => {
                const ed =
                  locale === "hi" && book.editions.hi.enabled
                    ? book.editions.hi
                    : book.editions.en;
                return (
                  <li key={book.id}>
                    <Link
                      href={`/books/${book.slug}`}
                      className="group flex flex-col"
                    >
                      <span className="transition group-hover:text-[#D4C5A5]">
                        {ed.title}
                      </span>
                      <span className="text-[11px] text-[#D4C5A5]/60">
                        {book.status === "published"
                          ? t.home.publishedBadge
                          : t.home.comingSoonBadge}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Legal & Author Portal */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.2em] text-[#D4C5A5] uppercase">
              {t.footer.legalTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F1EBDD]/75">
              <li>
                <Link href="/privacy" className="hover:text-[#D4C5A5]">
                  {t.footer.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-[#D4C5A5]">
                  {t.footer.copyrightPage}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#D4C5A5]/80 hover:text-[#D4C5A5]"
                >
                  <span>{t.footer.adminPortal}</span>
                  <span>→</span>
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (isAdmin) {
                      setEditMode(!editMode);
                    } else {
                      openLoginModal();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#D4C5A5] hover:underline"
                >
                  <Pencil className="h-3 w-3" />
                  <span>
                    {isAdmin
                      ? editMode
                        ? "Exit Visual Edit Mode"
                        : "Edit Website Visually"
                      : "Unlock Live Page Editor"}
                  </span>
                </button>
              </li>
            </ul>
            <p className="mt-6 text-xs text-[#F1EBDD]/50">
              <EditableText
                value={settings.contactEmail}
                label="Contact Email"
                onSave={async (next) => {
                  await saveSettings({ ...settings, contactEmail: next });
                }}
              />
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D4C5A5]/10 pt-8 text-xs text-[#F1EBDD]/50 sm:flex-row">
          <p>
            <EditableBilingual
              value={settings.copyrightNotice}
              label="Copyright Notice"
              onSave={async (next) => {
                await saveSettings({ ...settings, copyrightNotice: next });
              }}
            />
          </p>
          <p className="tracking-wider uppercase text-[#D4C5A5]/60">
            {locale === "hi"
              ? "अंग्रेज़ी एवं हिंदी साहित्य"
              : "Bilingual Literary Edition · EN / हिं"}
          </p>
        </div>
      </div>
    </footer>
  );
}
