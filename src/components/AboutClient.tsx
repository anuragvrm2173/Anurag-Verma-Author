"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Feather, Mail, Plus, Trash2 } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { EditableBilingual, EditableCopy } from "./inline/EditableText";
import { AuthorPortraitWithAlbum } from "./AuthorAlbumModal";
import { SmartImage } from "./SmartImage";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { SiteSettings } from "@/lib/types";

const BIO_CARD_ACCENTS = [
  { badge: "bg-[#FFF1E6] text-[#C2592B]", bar: "from-[#C2592B] to-[#E08A48]" },
  { badge: "bg-[#EEF4FC] text-[#2B4C7E]", bar: "from-[#2B4C7E] to-[#4D77B8]" },
  { badge: "bg-[#FCEEF2] text-[#9E3B52]", bar: "from-[#9E3B52] to-[#C85C75]" },
  { badge: "bg-[#EAF6F1] text-[#2E6F5E]", bar: "from-[#2E6F5E] to-[#4A9A84]" },
];

const INTEREST_CHIPS = [
  "border-[#C2592B]/25 bg-[#FFF6EE] text-[#9A421D]",
  "border-[#2B4C7E]/25 bg-[#EEF4FC] text-[#233F6B]",
  "border-[#9E3B52]/25 bg-[#FCEEF2] text-[#832C41]",
  "border-[#2E6F5E]/25 bg-[#EAF6F1] text-[#225849]",
];

export function AboutClient({
  settings: initialSettings,
}: {
  settings: SiteSettings;
}) {
  const { locale } = useLocale();
  const { settings, saveSettings, editMode } = useAdminEdit();
  const activeSettings = settings || initialSettings;
  const t = UI_COPY[locale];

  async function addBioSection() {
    const next = {
      ...activeSettings,
      bioSections: [
        ...activeSettings.bioSections,
        {
          id: `bio-${Date.now().toString().slice(-4)}`,
          key: `section_${activeSettings.bioSections.length + 1}`,
          title: { en: "New Section Title", hi: "नया अनुभाग शीर्षक" },
          content: {
            en: "Click to write this biography section in English.",
            hi: "हिंदी में यह अनुभाग लिखने के लिए क्लिक करें।",
          },
        },
      ],
    };
    await saveSettings(next);
  }

  async function removeBioSection(id: string) {
    const next = {
      ...activeSettings,
      bioSections: activeSettings.bioSections.filter((s) => s.id !== id),
    };
    await saveSettings(next);
  }

  return (
    <div className="cinematic-vignette py-14 text-[#1F1B18] md:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#E5DACB] pb-12">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#C2592B] uppercase">
            <EditableCopy
              copyKey="about.eyebrow"
              fallbackEn={UI_COPY.en.about.eyebrow}
              fallbackHi={UI_COPY.hi.about.eyebrow}
              label="About Page Eyebrow"
            />
          </p>
          <h1 className="mt-3 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-6xl">
            <EditableBilingual
              value={activeSettings.authorName}
              label="Author Name"
              onSave={async (next) => {
                await saveSettings({ ...activeSettings, authorName: next });
              }}
            />
          </h1>
          <p className="mt-3 font-literary text-xl italic text-[#9E3B52]">
            <EditableCopy
              copyKey="about.subtitle"
              fallbackEn={UI_COPY.en.about.subtitle}
              fallbackHi={UI_COPY.hi.about.subtitle}
              label="About Page Subtitle"
            />
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#DFD1BE] bg-white p-2.5 shadow-[0_18px_45px_-20px_rgba(45,32,18,0.2)]">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-b from-[#FFF4E8] via-[#FCEEF2] to-[#EEF4FC]">
                <AuthorPortraitWithAlbum
                  primarySrc={
                    activeSettings.authorPhotoUrl ||
                    "/images/author/author-reading.jpg"
                  }
                  alt={activeSettings.authorName.en}
                  caption={activeSettings.authorPhotoCaption.en}
                  onSavePrimary={async (nextUrl) => {
                    await saveSettings({
                      ...activeSettings,
                      authorPhotoUrl: nextUrl,
                    });
                  }}
                />
              </div>
              <div className="mt-2 rounded-xl border border-[#E8DDCE] bg-[#FFF8EE] p-5">
                <p className="font-literary text-lg italic text-[#C2592B]">
                  “
                  <EditableBilingual
                    value={activeSettings.heroQuote}
                    label="Author Quote"
                    multiline
                    onSave={async (next) => {
                      await saveSettings({
                        ...activeSettings,
                        heroQuote: next,
                      });
                    }}
                  />
                  ”
                </p>
                <p className="mt-3 text-[11px] font-medium text-[#7A6F64]">
                  <EditableBilingual
                    value={activeSettings.authorPhotoCaption}
                    label="Photo Caption"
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
          </div>

          <div className="space-y-10 lg:col-span-8">
            <p className="font-literary text-2xl leading-relaxed text-[#1F1B18] sm:text-3xl">
              <EditableBilingual
                value={activeSettings.shortBio}
                label="Lead Author Biography"
                multiline
                onSave={async (next) => {
                  await saveSettings({ ...activeSettings, shortBio: next });
                }}
              />
            </p>

            <div className="space-y-7 border-t border-[#E5DACB] pt-10">
              {activeSettings.bioSections.map((section, idx) => {
                const accent = BIO_CARD_ACCENTS[idx % BIO_CARD_ACCENTS.length];
                return (
                  <article
                    key={section.id}
                    className="literary-card relative overflow-hidden rounded-2xl p-7 sm:p-8"
                  >
                    <div
                      className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${accent.bar}`}
                    />
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase ${accent.badge}`}
                      >
                        <Feather className="h-3.5 w-3.5" />
                        <span>0{idx + 1}</span>
                      </span>
                      {editMode && (
                        <button
                          type="button"
                          onClick={() => removeBioSection(section.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-rose-300 bg-rose-50 px-2.5 py-1 text-[10px] font-semibold text-rose-700 uppercase hover:bg-rose-100"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                    <h2 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                      <EditableBilingual
                        value={section.title}
                        label={`Bio Section ${idx + 1} Title`}
                        onSave={async (next) => {
                          const updated = activeSettings.bioSections.map((s) =>
                            s.id === section.id ? { ...s, title: next } : s
                          );
                          await saveSettings({
                            ...activeSettings,
                            bioSections: updated,
                          });
                        }}
                      />
                    </h2>
                    <p className="mt-3 whitespace-pre-line text-sm leading-[1.9] text-[#4E463F] sm:text-base">
                      <EditableBilingual
                        value={section.content}
                        label={`Bio Section ${idx + 1} Content`}
                        multiline
                        onSave={async (next) => {
                          const updated = activeSettings.bioSections.map((s) =>
                            s.id === section.id ? { ...s, content: next } : s
                          );
                          await saveSettings({
                            ...activeSettings,
                            bioSections: updated,
                          });
                        }}
                      />
                    </p>
                  </article>
                );
              })}

              {editMode && (
                <button
                  type="button"
                  onClick={addBioSection}
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#C2592B]/50 bg-[#FFF6EE] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#C2592B] uppercase hover:bg-[#FFF1E6]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Biography Subsection</span>
                </button>
              )}
            </div>

            {/* Literary Interests */}
            {(activeSettings.literaryInterests?.length > 0 || editMode) && (
              <div className="literary-card rounded-2xl p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold tracking-[0.24em] text-[#2B4C7E] uppercase">
                    {locale === "hi" ? "साहित्यिक रुचियाँ" : "Literary Interests"}
                  </p>
                  {editMode && (
                    <button
                      type="button"
                      onClick={async () => {
                        await saveSettings({
                          ...activeSettings,
                          literaryInterests: [
                            ...(activeSettings.literaryInterests || []),
                            { en: "New Literary Interest", hi: "नई साहित्यिक रुचि" },
                          ],
                        });
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-[#2B4C7E]/35 bg-[#EEF4FC] px-3 py-1 text-[10px] font-semibold text-[#2B4C7E] uppercase hover:bg-[#2B4C7E] hover:text-white"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Interest</span>
                    </button>
                  )}
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {(activeSettings.literaryInterests || []).map(
                    (interest, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
                          INTEREST_CHIPS[idx % INTEREST_CHIPS.length]
                        }`}
                      >
                        <EditableBilingual
                          value={interest}
                          label={`Literary Interest ${idx + 1}`}
                          onSave={async (next) => {
                            const updated = (
                              activeSettings.literaryInterests || []
                            ).map((item, i) => (i === idx ? next : item));
                            await saveSettings({
                              ...activeSettings,
                              literaryInterests: updated,
                            });
                          }}
                        />
                        {editMode && (
                          <button
                            type="button"
                            onClick={async () => {
                              const updated = (
                                activeSettings.literaryInterests || []
                              ).filter((_, i) => i !== idx);
                              await saveSettings({
                                ...activeSettings,
                                literaryInterests: updated,
                              });
                            }}
                            className="text-rose-600 hover:text-rose-800"
                            title="Remove interest"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Author Profile Basic Details */}
            {activeSettings.authorFacts?.length > 0 && (
              <div className="literary-card rounded-2xl p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.24em] text-[#2E6F5E] uppercase">
                  {locale === "hi" ? "लेखक प्रोफ़ाइल विवरण" : "Author Profile"}
                </p>
                <dl className="mt-5 divide-y divide-[#E8DDCE] text-sm">
                  {activeSettings.authorFacts.map((fact) => (
                    <div
                      key={fact.id}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                    >
                      <dt className="text-xs font-semibold tracking-wider text-[#7A6F64] uppercase">
                        <EditableBilingual
                          value={fact.label}
                          label="Fact Label"
                          onSave={async (next) => {
                            const updated = activeSettings.authorFacts.map(
                              (f) =>
                                f.id === fact.id ? { ...f, label: next } : f
                            );
                            await saveSettings({
                              ...activeSettings,
                              authorFacts: updated,
                            });
                          }}
                        />
                      </dt>
                      <dd className="font-medium text-[#1F1B18]">
                        <EditableBilingual
                          value={fact.value}
                          label={`Profile: ${fact.label.en}`}
                          onSave={async (next) => {
                            const updated = activeSettings.authorFacts.map(
                              (f) =>
                                f.id === fact.id ? { ...f, value: next } : f
                            );
                            await saveSettings({
                              ...activeSettings,
                              authorFacts: updated,
                            });
                          }}
                        />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Author Moments Gallery */}
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#9E3B52] uppercase">
                {locale === "hi"
                  ? "लेखक की झलकियाँ"
                  : "In Frame — Author Moments"}
              </p>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {[
                  {
                    src: "/images/author/author-side.jpg",
                    caption:
                      locale === "hi"
                        ? "विचारमग्न पल"
                        : "Quiet Reflections",
                  },
                  {
                    src: "/images/author-portrait.jpg",
                    caption:
                      locale === "hi"
                        ? "आधिकारिक लेखक पोर्ट्रेट"
                        : "Official Portrait",
                  },
                  {
                    src: "/images/author/author-courtyard.jpg",
                    caption:
                      locale === "hi"
                        ? "यात्रा के क्षण"
                        : "Moments Along the Way",
                  },
                ].map((item) => (
                  <div
                    key={item.src}
                    className="literary-card overflow-hidden rounded-xl bg-white"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#f4efe4]">
                      <SmartImage
                        src={item.src}
                        alt={item.caption}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover object-top transition duration-300 hover:scale-105"
                      />
                    </div>
                    <p className="px-2 py-2 text-center text-[10px] font-semibold tracking-wider text-[#C2592B] sm:px-3.5 sm:py-2.5 sm:text-[11px]">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/books"
                className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
              >
                <BookOpen className="h-4 w-4" />
                <span>{t.hero.exploreBooks}</span>
              </Link>
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E]/35 bg-[#EAF6F1] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
              >
                <span>{t.home.discoverJourney}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Media, Releases & Press Appearances */}
            {(activeSettings.mediaAppearances?.length ?? 0) > 0 && (
              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.22em] text-[#9E3B52] uppercase">
                      {locale === "hi"
                        ? "मीडिया, विमोचन एवं उपस्थिति"
                        : "Media, Releases & Appearances"}
                    </p>
                    <h2 className="mt-1 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                      {locale === "hi"
                        ? "प्रकाशन, संवाद एवं प्रेस डेस्क"
                        : "Publications, Talks & Press Desk"}
                    </h2>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {activeSettings.mediaAppearances?.map((item) => {
                    const isInternal = item.url.startsWith("/");
                    const cardContent = (
                      <div className="literary-card flex h-full flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.18em] uppercase">
                            <span className="rounded-full bg-[#FCEEF2] px-2.5 py-0.5 text-[#9E3B52]">
                              {item.kind}
                            </span>
                            <span className="text-[#7A6F64]">{item.date}</span>
                          </div>
                          <p className="mt-2.5 text-[11px] font-semibold text-[#2B4C7E]">
                            {item.outlet}
                          </p>
                          <h3 className="mt-1 font-literary text-xl font-semibold text-[#1F1B18]">
                            {pickText(item.title, locale)}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#4E463F]">
                            {pickText(item.description, locale)}
                          </p>
                        </div>
                        {item.url && (
                          <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#C2592B] uppercase">
                            <span>
                              {locale === "hi" ? "अधिक देखें" : "Open Link"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    );

                    if (!item.url) {
                      return <div key={item.id}>{cardContent}</div>;
                    }
                    return isInternal ? (
                      <Link key={item.id} href={item.url}>
                        {cardContent}
                      </Link>
                    ) : (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {cardContent}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Direct Contact the Author Card inside About Page */}
            <div className="rounded-3xl border border-[#C2592B]/25 bg-gradient-to-br from-[#FFF1E6]/80 via-white to-[#FCEEF2]/50 p-7 shadow-sm sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                <Mail className="h-4 w-4" />
                <span>
                  {locale === "hi" ? "लेखक से संपर्क" : "Connect with Anurag Verma"}
                </span>
              </div>
              <h3 className="mt-2 font-literary text-2xl font-semibold text-[#1F1B18] sm:text-3xl">
                {locale === "hi"
                  ? "संदेश, साक्षात्कार या पुस्तक पूछताछ के लिए जुड़ें"
                  : "Letters, Interviews, Signed Copies & Collaborations"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E463F]">
                {locale === "hi"
                  ? "यदि कोई कहानी आपके दिल को छू गई हो, या आप पुस्तक, पॉडकास्ट, साहित्यिक संवाद अथवा प्रकाशन संबंधी बात करना चाहते हैं, तो सीधे संपर्क करें।"
                  : "Whether a chapter resonated deeply or you'd like to reach out regarding books, signed copies, literary events, or media conversations, your message is always welcome."}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{t.home.sendEnquiry}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`mailto:${activeSettings.contactEmail}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-5 py-3 text-xs font-medium text-[#2B4C7E] transition hover:bg-[#2B4C7E] hover:text-white"
                >
                  <span>{activeSettings.contactEmail}</span>
                </a>
                {activeSettings.instagramUrl && (
                  <a
                    href={activeSettings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-4 py-3 text-xs font-medium text-[#9E3B52] hover:bg-[#9E3B52] hover:text-white"
                  >
                    Instagram
                  </a>
                )}
                {activeSettings.goodreadsUrl && (
                  <a
                    href={activeSettings.goodreadsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-4 py-3 text-xs font-medium text-[#2E6F5E] hover:bg-[#2E6F5E] hover:text-white"
                  >
                    Goodreads
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
