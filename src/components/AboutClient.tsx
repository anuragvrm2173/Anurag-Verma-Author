"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Feather, Mail, Plus, Trash2 } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { Reveal } from "./Reveal";
import { EditableBilingual, EditableCopy } from "./inline/EditableText";
import { AuthorPortraitWithAlbum } from "./AuthorAlbumModal";
import { UI_COPY } from "@/lib/i18n";
import type { SiteSettings } from "@/lib/types";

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
    <div className="cinematic-vignette py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="border-b border-[#D4C5A5]/15 pb-12">
            <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
              <EditableCopy
                copyKey="about.eyebrow"
                fallbackEn={UI_COPY.en.about.eyebrow}
                fallbackHi={UI_COPY.hi.about.eyebrow}
                label="About Page Eyebrow"
              />
            </p>
            <h1 className="mt-3 font-literary text-4xl text-[#F1EBDD] sm:text-6xl">
              <EditableBilingual
                value={activeSettings.authorName}
                label="Author Name"
                onSave={async (next) => {
                  await saveSettings({ ...activeSettings, authorName: next });
                }}
              />
            </h1>
            <p className="mt-3 font-literary text-xl italic text-[#D4C5A5]">
              <EditableCopy
                copyKey="about.subtitle"
                fallbackEn={UI_COPY.en.about.subtitle}
                fallbackHi={UI_COPY.hi.about.subtitle}
                label="About Page Subtitle"
              />
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#D4C5A5]/25 bg-[#292725] gold-glow">
              <div className="aspect-[4/5] bg-gradient-to-b from-[#f4efe4] via-[#ebe3d3] to-[#262320]">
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
              <div className="border-t border-[#D4C5A5]/15 bg-[#151515] p-5">
                <p className="font-literary text-lg italic text-[#D4C5A5]">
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
                <p className="mt-3 text-[11px] text-[#F1EBDD]/55">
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
          </Reveal>

          <div className="space-y-10 lg:col-span-8">
            <Reveal>
              <p className="font-literary text-2xl leading-relaxed text-[#F1EBDD] sm:text-3xl">
                <EditableBilingual
                  value={activeSettings.shortBio}
                  label="Lead Author Biography"
                  multiline
                  onSave={async (next) => {
                    await saveSettings({ ...activeSettings, shortBio: next });
                  }}
                />
              </p>
            </Reveal>

            <div className="space-y-8 border-t border-[#D4C5A5]/15 pt-10">
              {activeSettings.bioSections.map((section, idx) => (
                <Reveal key={section.id} delay={idx * 60}>
                  <article className="rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/30 p-7 sm:p-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] text-[#D4C5A5] uppercase">
                        <Feather className="h-3.5 w-3.5" />
                        <span>0{idx + 1}</span>
                      </div>
                      {editMode && (
                        <button
                          type="button"
                          onClick={() => removeBioSection(section.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-rose-400/30 px-2.5 py-1 text-[10px] text-rose-300 uppercase hover:bg-rose-950/40"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                    <h2 className="mt-2 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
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
                    <p className="mt-3 whitespace-pre-line text-sm leading-[1.9] text-[#F1EBDD]/80 sm:text-base">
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
                </Reveal>
              ))}

              {editMode && (
                <button
                  type="button"
                  onClick={addBioSection}
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#D4C5A5]/45 px-5 py-2.5 text-xs tracking-wider text-[#D4C5A5] uppercase hover:bg-[#D4C5A5]/10"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Biography Subsection</span>
                </button>
              )}
            </div>

            {/* Literary Interests */}
            {(activeSettings.literaryInterests?.length > 0 || editMode) && (
              <Reveal delay={120}>
                <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#191817] p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs tracking-[0.24em] text-[#D4C5A5] uppercase">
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
                        className="inline-flex items-center gap-1 rounded-full border border-[#D4C5A5]/40 px-3 py-1 text-[10px] text-[#D4C5A5] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]"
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
                          className="flex items-center justify-between gap-2 rounded-xl border border-[#D4C5A5]/15 bg-[#292725]/45 px-4 py-3 text-sm text-[#F1EBDD]/90"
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
                              className="text-rose-300 hover:text-rose-200"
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
              </Reveal>
            )}

            {/* Author Profile Basic Details */}
            {activeSettings.authorFacts?.length > 0 && (
              <Reveal delay={160}>
                <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/30 p-7 sm:p-8">
                  <p className="text-xs tracking-[0.24em] text-[#D4C5A5] uppercase">
                    {locale === "hi" ? "लेखक प्रोफ़ाइल विवरण" : "Author Profile"}
                  </p>
                  <dl className="mt-5 divide-y divide-[#D4C5A5]/12 text-sm">
                    {activeSettings.authorFacts.map((fact) => (
                      <div
                        key={fact.id}
                        className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                      >
                        <dt className="text-xs tracking-wider text-[#D4C5A5]/80 uppercase">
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
                        <dd className="text-[#F1EBDD]">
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
              </Reveal>
            )}

            {/* Author Moments Gallery */}
            <Reveal delay={180}>
              <div className="space-y-4">
                <p className="text-xs tracking-[0.24em] text-[#D4C5A5] uppercase">
                  {locale === "hi"
                    ? "लेखक की झलकियाँ"
                    : "In Frame — Author Moments"}
                </p>
                <div className="grid gap-4 sm:grid-cols-3">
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
                      className="literary-card overflow-hidden rounded-xl"
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-[#f4efe4]">
                        <img
                          src={item.src}
                          alt={item.caption}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition duration-300 hover:scale-105"
                        />
                      </div>
                      <p className="px-3.5 py-2.5 text-center text-[11px] tracking-wider text-[#D4C5A5]">
                        {item.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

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
                className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F1EBDD] uppercase transition hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
              >
                <span>{t.home.discoverJourney}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Direct Contact the Author Card inside About Page */}
            <Reveal delay={200}>
              <div className="literary-card rounded-2xl p-7 sm:p-8">
                <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] text-[#D4C5A5] uppercase">
                  <Mail className="h-4 w-4" />
                  <span>
                    {locale === "hi" ? "लेखक से संपर्क" : "Connect with Anurag Verma"}
                  </span>
                </div>
                <h3 className="mt-2 font-literary text-2xl text-[#F1EBDD] sm:text-3xl">
                  {locale === "hi"
                    ? "संदेश, साक्षात्कार या पुस्तक पूछताछ के लिए जुड़ें"
                    : "Letters, Interviews, Signed Copies & Collaborations"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F1EBDD]/75">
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
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/35 px-5 py-3 text-xs text-[#D4C5A5] transition hover:border-[#D4C5A5] hover:bg-[#D4C5A5]/10"
                  >
                    <span>{activeSettings.contactEmail}</span>
                  </a>
                  {activeSettings.instagramUrl && (
                    <a
                      href={activeSettings.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-[#D4C5A5]/25 px-4 py-3 text-xs text-[#F1EBDD]/85 hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                    >
                      Instagram
                    </a>
                  )}
                  {activeSettings.goodreadsUrl && (
                    <a
                      href={activeSettings.goodreadsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-[#D4C5A5]/25 px-4 py-3 text-xs text-[#F1EBDD]/85 hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                    >
                      Goodreads
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
