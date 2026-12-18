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
    <footer className="border-t border-[#DFD1BE] bg-gradient-to-b from-[#F4ECE0] to-[#EDE2D2] text-[#1F1B18]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Author Intro */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <SmartImage
                src="/images/av-emblem.jpg"
                alt="Anurag Verma Emblem"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border border-[#C2592B]/40 object-cover shadow-sm"
              />
              <div>
                <p className="font-literary text-2xl font-semibold tracking-[0.16em] text-[#1F1B18] uppercase">
                  {pickText(settings.authorName, locale)}
                </p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-[#C2592B] uppercase">
                  {pickText(settings.authorTitle, locale)}
                </p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#4E463F]">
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
                  className="rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] p-2 text-[#9E3B52] transition hover:bg-[#9E3B52] hover:text-white"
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
                  className="rounded-full border border-[#C2592B]/30 bg-[#FFF1E6] p-2 text-[#C2592B] transition hover:bg-[#C2592B] hover:text-white"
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
                  className="rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] p-2 text-[#2E6F5E] transition hover:bg-[#2E6F5E] hover:text-white"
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
                  className="rounded-full border border-[#6E6359]/30 bg-white p-2 text-xs font-semibold text-[#1F1B18] transition hover:bg-[#1F1B18] hover:text-white"
                >
                  𝕏
                </a>
              )}
              {settings.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  aria-label="Email"
                  className="rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] p-2 text-[#2B4C7E] transition hover:bg-[#2B4C7E] hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#C2592B] uppercase">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4E463F]">
              <li>
                <Link href="/" className="hover:text-[#C2592B]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C2592B]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-[#C2592B]">
                  {t.nav.books}
                </Link>
              </li>
              <li>
                <Link href="/stories" className="hover:text-[#C2592B]">
                  {t.nav.stories}
                </Link>
              </li>
              <li>
                <Link href="/journey" className="hover:text-[#C2592B]">
                  {t.nav.journey}
                </Link>
              </li>
              <li>
                <Link href="/publisher" className="hover:text-[#C2592B]">
                  {t.nav.publisher}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C2592B]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Books */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#2B4C7E] uppercase">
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
                      <span className="font-medium text-[#1F1B18] transition group-hover:text-[#2B4C7E]">
                        {ed.title}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          book.status === "published"
                            ? "text-[#2E6F5E]"
                            : "text-[#B8862D]"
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

          {/* Legal & Author Portal */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#2E6F5E] uppercase">
              {t.footer.legalTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4E463F]">
              <li>
                <Link href="/privacy" className="hover:text-[#C2592B]">
                  {t.footer.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#C2592B]">
                  {locale === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"}
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-[#C2592B]">
                  {t.footer.copyrightPage}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 font-medium text-[#2B4C7E] hover:text-[#C2592B]"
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
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E3B52] hover:underline"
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
            <p className="mt-6 text-xs text-[#7A6F64]">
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

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#DFD1BE] pt-8 text-xs text-[#7A6F64] sm:flex-row">
          <p>
            <EditableBilingual
              value={settings.copyrightNotice}
              label="Copyright Notice"
              onSave={async (next) => {
                await saveSettings({ ...settings, copyrightNotice: next });
              }}
            />
          </p>
          <p className="font-medium tracking-wider text-[#9E3B52] uppercase">
            {locale === "hi"
              ? "अंग्रेज़ी एवं हिंदी साहित्य"
              : "Bilingual Literary Edition · EN / हिं"}
          </p>
        </div>
      </div>
    </footer>
  );
}
