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
import { Reveal } from "./Reveal";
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
    <div className="cinematic-vignette py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="border-b border-[#D4C5A5]/15 pb-12">
            <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
              <EditableCopy
                copyKey="publisher.eyebrow"
                fallbackEn={UI_COPY.en.publisher.eyebrow}
                fallbackHi={UI_COPY.hi.publisher.eyebrow}
                label="Publisher Eyebrow"
              />
            </p>
            <h1 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-6xl">
              <EditableCopy
                copyKey="publisher.title"
                fallbackEn={UI_COPY.en.publisher.title}
                fallbackHi={UI_COPY.hi.publisher.title}
                label="Publisher Title"
              />
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-[#F1EBDD]/75 sm:text-base">
              <EditableCopy
                copyKey="publisher.subtitle"
                fallbackEn={UI_COPY.en.publisher.subtitle}
                fallbackHi={UI_COPY.hi.publisher.subtitle}
                label="Publisher Subtitle"
                multiline
              />
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 rounded-2xl border border-[#D4C5A5]/25 bg-[#292725]/45 p-8 sm:p-12">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="flex flex-col items-center gap-3 md:col-span-4">
                {activeSettings.publisherLogoUrl ? (
                  <div className="h-44 w-44 overflow-hidden rounded-xl border border-[#D4C5A5]/25 bg-[#151515] p-4">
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
                  <div className="flex h-44 w-44 flex-col items-center justify-center rounded-2xl border border-[#D4C5A5]/30 bg-[#151515] text-center">
                    <Building2 className="h-10 w-10 text-[#D4C5A5]" />
                    <span className="mt-3 px-4 text-[10px] tracking-[0.22em] text-[#D4C5A5]/80 uppercase">
                      Official Imprint
                    </span>
                    {editMode && (
                      <label className="mt-3 inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D4C5A5]/40 px-3 py-1 text-[10px] text-[#D4C5A5] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]">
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
                <h2 className="font-literary text-3xl text-[#F1EBDD] sm:text-4xl">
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
                <p className="font-literary text-lg italic text-[#D4C5A5]">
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
                <p className="text-sm leading-[1.85] text-[#F1EBDD]/80 sm:text-base">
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

                <div className="flex flex-wrap gap-6 pt-2 text-xs text-[#F1EBDD]/75">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#D4C5A5]" />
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
                    <Mail className="h-4 w-4 text-[#D4C5A5]" />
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
                      className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
                    >
                      <span>{t.publisher.officialWebsite}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {editMode && (
                    <span className="text-xs text-[#D4C5A5]">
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
        </Reveal>

        {/* Official Imprint Partners (Pothi.com & Notion Press) */}
        <Reveal delay={140}>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="literary-card flex flex-col justify-between rounded-2xl p-7">
              <div>
                <span className="text-[10px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                  {locale === "hi"
                    ? "अंग्रेज़ी संस्करण प्रकाशक"
                    : "English Edition Publisher"}
                </span>
                <h3 className="mt-2 font-literary text-2xl text-[#F1EBDD]">
                  Pothi.com
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F1EBDD]/75">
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/45 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#D4C5A5] uppercase transition hover:bg-[#D4C5A5] hover:text-[#151515]"
                >
                  <span>Pothi Store</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="literary-card flex flex-col justify-between rounded-2xl p-7">
              <div>
                <span className="text-[10px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                  {locale === "hi"
                    ? "हिंदी संस्करण प्रकाशक"
                    : "Hindi Edition Publisher"}
                </span>
                <h3 className="mt-2 font-literary text-2xl text-[#F1EBDD]">
                  Notion Press
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F1EBDD]/75">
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/45 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#D4C5A5] uppercase transition hover:bg-[#D4C5A5] hover:text-[#151515]"
                >
                  <span>Notion Press</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-16">
          <h2 className="font-literary text-3xl text-[#F1EBDD]">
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
                  className="group flex flex-col justify-between rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-6 transition hover:border-[#D4C5A5]/45"
                >
                  <div>
                    <span className="text-[10px] tracking-[0.2em] text-[#D4C5A5] uppercase">
                      {book.status === "published"
                        ? t.home.publishedBadge
                        : t.home.comingSoonBadge}
                    </span>
                    <h3 className="mt-2 font-literary text-2xl text-[#F1EBDD] group-hover:text-[#D4C5A5]">
                      {ed.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#F1EBDD]/65">
                      ISBN: {ed.isbn}
                    </p>
                    <p className="mt-3 line-clamp-3 text-sm text-[#F1EBDD]/75">
                      {ed.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-[#D4C5A5] uppercase">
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
