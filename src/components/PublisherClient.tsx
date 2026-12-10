"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ExternalLink,
  ImagePlus,
  Mail,
  MapPin,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import {
  EditableBilingual,
  EditableCopy,
  EditableText,
} from "./inline/EditableText";
import { EditableImage } from "./inline/EditableImage";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { Book, SiteSettings } from "@/lib/types";

export function PublisherClient({
  settings: initialSettings,
  books,
}: {
  settings: SiteSettings;
  books: Book[];
}) {
  const { locale } = useLocale();
  const { settings, saveSettings, editMode, uploadImage } = useAdminEdit();
  const activeSettings = settings || initialSettings;
  const t = UI_COPY[locale];

  return (
    <div className="cinematic-vignette py-14 text-[#1F1B18] md:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#E5DACB] pb-12">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#2E6F5E] uppercase">
            <EditableCopy
              copyKey="publisher.eyebrow"
              fallbackEn={UI_COPY.en.publisher.eyebrow}
              fallbackHi={UI_COPY.hi.publisher.eyebrow}
              label="Publisher Eyebrow"
            />
          </p>
          <h1 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-6xl">
            <EditableCopy
              copyKey="publisher.title"
              fallbackEn={UI_COPY.en.publisher.title}
              fallbackHi={UI_COPY.hi.publisher.title}
              label="Publisher Title"
            />
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#4E463F] sm:text-base">
            <EditableCopy
              copyKey="publisher.subtitle"
              fallbackEn={UI_COPY.en.publisher.subtitle}
              fallbackHi={UI_COPY.hi.publisher.subtitle}
              label="Publisher Subtitle"
              multiline
            />
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-[#2E6F5E]/25 bg-gradient-to-br from-[#EAF6F1]/75 via-white to-[#FFF8EE] p-8 shadow-sm sm:p-12">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="flex flex-col items-center gap-3 md:col-span-4">
              {activeSettings.publisherLogoUrl ? (
                <div className="h-44 w-44 overflow-hidden rounded-2xl border border-[#DFD1BE] bg-white p-4 shadow-sm">
                  <EditableImage
                    src={activeSettings.publisherLogoUrl}
                    alt={pickText(activeSettings.publisherName, locale)}
                    label="Publisher Logo"
                    className="h-full w-full object-contain"
                    onSave={async (nextUrl) => {
                      await saveSettings({
                        ...activeSettings,
                        publisherLogoUrl: nextUrl,
                      });
                    }}
                  />
                </div>
              ) : (
                <div className="flex h-44 w-44 flex-col items-center justify-center rounded-2xl border border-[#2E6F5E]/25 bg-white text-center shadow-sm">
                  <Building2 className="h-10 w-10 text-[#2E6F5E]" />
                  <span className="mt-3 px-4 text-[10px] font-semibold tracking-[0.22em] text-[#2E6F5E] uppercase">
                    Official Imprint
                  </span>
                  {editMode && (
                    <label className="mt-3 inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#2E6F5E]/35 bg-[#EAF6F1] px-3 py-1 text-[10px] font-semibold text-[#2E6F5E] uppercase hover:bg-[#2E6F5E] hover:text-white">
                      <ImagePlus className="h-3 w-3" />
                      <span>Upload Logo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const url = await uploadImage(f);
                          if (url) {
                            await saveSettings({
                              ...activeSettings,
                              publisherLogoUrl: url,
                            });
                          }
                        }}
                      />
                    </label>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-4 md:col-span-8">
              <h2 className="font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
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
              </h2>
              <p className="font-literary text-lg italic text-[#2E6F5E]">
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
              <p className="text-sm leading-[1.85] text-[#4E463F] sm:text-base">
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

              <div className="flex flex-wrap gap-6 pt-2 text-xs font-medium text-[#4E463F]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#C2592B]" />
                  <EditableBilingual
                    value={activeSettings.publisherCity}
                    label="Publisher City"
                    onSave={async (next) => {
                      await saveSettings({
                        ...activeSettings,
                        publisherCity: next,
                      });
                    }}
                  />
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#2B4C7E]" />
                  <EditableText
                    value={activeSettings.publisherEmail}
                    label="Publisher Email"
                    onSave={async (next) => {
                      await saveSettings({
                        ...activeSettings,
                        publisherEmail: next,
                      });
                    }}
                  />
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                {activeSettings.publisherWebsite && (
                  <a
                    href={activeSettings.publisherWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2E6F5E] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition hover:bg-[#24594b]"
                  >
                    <span>{t.publisher.officialWebsite}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {editMode && (
                  <span className="text-xs font-semibold text-[#C2592B]">
                    Website URL:{" "}
                    <EditableText
                      value={activeSettings.publisherWebsite}
                      label="Publisher Website URL"
                      onSave={async (next) => {
                        await saveSettings({
                          ...activeSettings,
                          publisherWebsite: next,
                        });
                      }}
                    />
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Official Imprint Partners (Pothi.com & Notion Press) */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="literary-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <span className="inline-block rounded-full bg-[#EEF4FC] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#2B4C7E] uppercase">
                {locale === "hi"
                  ? "अंग्रेज़ी संस्करण प्रकाशक"
                  : "English Edition Publisher"}
              </span>
              <h3 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18]">
                Pothi.com
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E463F]">
                {locale === "hi"
                  ? "The Last Goodbye I Never Got (English Edition) — ISBN 979-8903304608, Pothi Store, Amazon और Flipkart पर उपलब्ध।"
                  : "Official publisher for the English Edition of The Last Goodbye I Never Got (ISBN 979-8903304608), distributed via Pothi Store, Amazon India, and Flipkart."}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://store.pothi.com/book/anurag-verma-last-goodbye-i-never-got/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
              >
                <span>Pothi Store</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="literary-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <span className="inline-block rounded-full bg-[#FFF1E6] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#C2592B] uppercase">
                {locale === "hi"
                  ? "हिंदी संस्करण प्रकाशक"
                  : "Hindi Edition Publisher"}
              </span>
              <h3 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18]">
                Notion Press
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E463F]">
                {locale === "hi"
                  ? "The Last Goodbye I Never Got (हिंदी Edition) — ISBN 979-8905607691, Notion Press, Amazon और Flipkart पर उपलब्ध।"
                  : "Official publisher for the Hindi Edition of The Last Goodbye I Never Got (ISBN 979-8905607691), distributed via Notion Press, Amazon India, and Flipkart."}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://notionpress.com/in/read/the-last-goodbye-i-never-got"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C2592B]/35 bg-[#FFF1E6] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
              >
                <span>Notion Press</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="font-literary text-3xl font-semibold text-[#1F1B18]">
            {t.publisher.publishedCatalog}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {books.map((book) => {
              const ed =
                locale === "hi" && book.editions.hi.enabled
                  ? book.editions.hi
                  : book.editions.en;
              return (
                <Link
                  key={book.id}
                  href={`/books/${book.slug}`}
                  className="literary-card group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase ${
                        book.status === "published"
                          ? "bg-[#EAF6F1] text-[#2E6F5E]"
                          : "bg-[#FFF1E6] text-[#C2592B]"
                      }`}
                    >
                      {book.status === "published"
                        ? t.home.publishedBadge
                        : t.home.comingSoonBadge}
                    </span>
                    <h3 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18] group-hover:text-[#C2592B]">
                      {ed.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#7A6F64]">
                      ISBN: {ed.isbn}
                    </p>
                    <p className="mt-3 line-clamp-3 text-sm text-[#4E463F]">
                      {ed.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#C2592B] uppercase">
                    <span>{t.book.viewBookPage}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
