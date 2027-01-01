"use client";

import React from "react";
import Link from "next/link";
import { Mail, BookOpen, Pencil } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { SmartImage } from "./SmartImage";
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
    <footer className="border-t border-[#DFD1BE] bg-[#F4ECE0] text-[#1F1B18]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Author Intro */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <SmartImage
                src="/images/av-emblem.jpg"
                alt="Anurag Verma Emblem"
                width={42}
                height={42}
                className="h-10 w-10 rounded-full border border-[#DFD1BE] object-cover"
              />
              <div>
                <p className="font-literary text-xl font-semibold tracking-[0.06em] text-[#1F1B18]">
                  {pickText(settings.authorName, locale)}
                </p>
                <p className="text-[10px] font-medium tracking-[0.2em] text-[#7A6F64] uppercase">
                  {pickText(settings.authorTitle, locale)}
                </p>
              </div>
            </Link>
            <p className="mt-4 font-literary text-base italic leading-relaxed text-[#4E463F]">
              “
              <EditableBilingual
                value={settings.heroQuote}
                label="Footer Quote"
                multiline
                onSave={async (next) => {
                  await saveSettings({ ...settings, heroQuote: next });
                }}
              />
              ”
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] p-2 text-[#4E463F] transition hover:border-[#C2592B] hover:text-[#C2592B]"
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
                  className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] p-2 text-[#4E463F] transition hover:border-[#C2592B] hover:text-[#C2592B]"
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
                  className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] p-2 text-[#4E463F] transition hover:border-[#2E6F5E] hover:text-[#2E6F5E]"
                >
                  <BookOpen className="h-4 w-4" />
                </a>
              )}
              {settings.xUrl && (
                <a
                  href={settings.xUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X / Twitter"
                  className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] px-2.5 py-1.5 text-xs font-semibold text-[#4E463F] transition hover:border-[#1F1B18] hover:text-[#1F1B18]"
                >
                  𝕏
                </a>
              )}
              {settings.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  aria-label="Email"
                  className="rounded-full border border-[#DFD1BE] bg-[#FFFDF9] p-2 text-[#4E463F] transition hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#7A6F64] uppercase">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4E463F]">
              <li>
                <Link href="/" className="transition hover:text-[#C2592B]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#C2592B]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/books" className="transition hover:text-[#C2592B]">
                  {t.nav.books}
                </Link>
              </li>
              <li>
                <Link href="/stories" className="transition hover:text-[#C2592B]">
                  {t.nav.stories}
                </Link>
              </li>
              <li>
                <Link
                  href="/behind-the-pages"
                  className="transition hover:text-[#C2592B]"
                >
                  {locale === "hi" ? "पन्नों के पीछे" : "Behind the Pages"}
                </Link>
              </li>
              <li>
                <Link href="/journey" className="transition hover:text-[#C2592B]">
                  {t.nav.journey}
                </Link>
              </li>
              <li>
                <Link
                  href="/publisher"
                  className="transition hover:text-[#C2592B]"
                >
                  {t.nav.publisher}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#C2592B]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Books */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#7A6F64] uppercase">
              {t.footer.booksTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#4E463F]">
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
                      <span className="font-medium text-[#1F1B18] transition group-hover:text-[#C2592B]">
                        {ed.title}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          book.status === "published"
                            ? "text-[#2E6F5E]"
                            : "text-[#9E3B52]"
                        }`}
                      >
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

          {/* Contact & Legal */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#7A6F64] uppercase">
              {t.footer.legalTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4E463F]">
              <li>
                <Link href="/privacy" className="transition hover:text-[#C2592B]">
                  {t.footer.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-[#C2592B]">
                  {locale === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"}
                </Link>
              </li>
              <li>
                <Link
                  href="/copyright"
                  className="transition hover:text-[#C2592B]"
                >
                  {t.footer.copyrightPage}
                </Link>
              </li>
            </ul>
            <div className="mt-5 border-t border-[#DFD1BE] pt-4 text-xs text-[#7A6F64]">
              <EditableText
                value={settings.contactEmail}
                label="Contact Email"
                onSave={async (next) => {
                  await saveSettings({ ...settings, contactEmail: next });
                }}
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#DFD1BE] pt-7 text-xs text-[#7A6F64] sm:flex-row">
          <p>
            <EditableBilingual
              value={settings.copyrightNotice}
              label="Copyright Notice"
              onSave={async (next) => {
                await saveSettings({ ...settings, copyrightNotice: next });
              }}
            />
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>
              {locale === "hi"
                ? "अंग्रेज़ी एवं हिंदी"
                : "English & हिंदी Editions"}
            </span>
            <span className="text-[#DFD1BE]" aria-hidden="true">
              ·
            </span>
            <Link
              href="/admin"
              className="transition hover:text-[#C2592B]"
            >
              {t.footer.adminPortal}
            </Link>
            <button
              type="button"
              onClick={() => {
                if (isAdmin) {
                  setEditMode(!editMode);
                } else {
                  openLoginModal();
                }
              }}
              className="inline-flex items-center gap-1 transition hover:text-[#C2592B]"
            >
              <Pencil className="h-3 w-3" />
              <span>
                {isAdmin
                  ? editMode
                    ? "Exit Visual Edit"
                    : "Visual Edit"
                  : "Author Login"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
