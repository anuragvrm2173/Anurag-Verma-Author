"use client";

import React, { useState } from "react";
import { BookOpen, CheckCircle2, Mail, Send } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { Reveal } from "./Reveal";
import { EditableCopy, EditableText } from "./inline/EditableText";
import { UI_COPY } from "@/lib/i18n";
import type { Enquiry, SiteSettings } from "@/lib/types";

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

function YoutubeIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

export function ContactClient({
  settings: initialSettings,
  initialType,
  initialBook,
}: {
  settings: SiteSettings;
  initialType?: string;
  initialBook?: string;
}) {
  const { locale } = useLocale();
  const { settings, saveSettings, editMode } = useAdminEdit();
  const activeSettings = settings || initialSettings;
  const t = UI_COPY[locale].contact;

  const validTypes = new Set<Enquiry["enquiryType"]>([
    "book",
    "signed_copy",
    "speaking",
    "collaboration",
    "publisher_media",
    "reader",
  ]);
  const defaultType: Enquiry["enquiryType"] =
    initialType && validTypes.has(initialType as Enquiry["enquiryType"])
      ? (initialType as Enquiry["enquiryType"])
      : "book";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] =
    useState<Enquiry["enquiryType"]>(defaultType);
  const [subject, setSubject] = useState(
    initialBook
      ? defaultType === "signed_copy"
        ? `Signed Copy Request: ${initialBook}`
        : initialBook
      : ""
  );
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "done" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, enquiryType, subject, message }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Failed to send message.");
      }
      setStatus("done");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Error submitting form");
    }
  }

  return (
    <div className="cinematic-vignette py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="border-b border-[#D4C5A5]/15 pb-12">
            <p className="text-xs tracking-[0.26em] text-[#D4C5A5] uppercase">
              <EditableCopy
                copyKey="contact.eyebrow"
                fallbackEn={UI_COPY.en.contact.eyebrow}
                fallbackHi={UI_COPY.hi.contact.eyebrow}
                label="Contact Eyebrow"
              />
            </p>
            <h1 className="mt-2 font-literary text-4xl text-[#F1EBDD] sm:text-6xl">
              <EditableCopy
                copyKey="contact.title"
                fallbackEn={UI_COPY.en.contact.title}
                fallbackHi={UI_COPY.hi.contact.title}
                label="Contact Page Title"
              />
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F1EBDD]/75 sm:text-base">
              <EditableCopy
                copyKey="contact.subtitle"
                fallbackEn={UI_COPY.en.contact.subtitle}
                fallbackHi={UI_COPY.hi.contact.subtitle}
                label="Contact Page Subtitle"
                multiline
              />
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/40 p-7 sm:p-10">
              {status === "done" ? (
                <div className="space-y-4 py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#D4C5A5]" />
                  <p className="font-literary text-2xl text-[#F1EBDD]">
                    {t.successMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="rounded-full border border-[#D4C5A5]/40 px-6 py-2.5 text-xs tracking-wider text-[#D4C5A5] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]"
                  >
                    {locale === "hi" ? "एक और संदेश भेजें" : "Send Another Note"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs tracking-wider text-[#D4C5A5] uppercase">
                        {t.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515]/80 px-4 py-3 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs tracking-wider text-[#D4C5A5] uppercase">
                        {t.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515]/80 px-4 py-3 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs tracking-wider text-[#D4C5A5] uppercase">
                        {t.typeLabel}
                      </label>
                      <select
                        value={enquiryType}
                        onChange={(e) =>
                          setEnquiryType(
                            e.target.value as Enquiry["enquiryType"]
                          )
                        }
                        className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-4 py-3 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                      >
                        <option value="book">{t.enquiryTypes.book}</option>
                        <option value="signed_copy">
                          {t.enquiryTypes.signed_copy}
                        </option>
                        <option value="speaking">
                          {t.enquiryTypes.speaking}
                        </option>
                        <option value="collaboration">
                          {t.enquiryTypes.collaboration}
                        </option>
                        <option value="publisher_media">
                          {t.enquiryTypes.publisher_media}
                        </option>
                        <option value="reader">{t.enquiryTypes.reader}</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs tracking-wider text-[#D4C5A5] uppercase">
                        {t.subjectLabel}
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515]/80 px-4 py-3 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs tracking-wider text-[#D4C5A5] uppercase">
                      {t.messageLabel}
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515]/80 px-4 py-3 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs text-rose-300">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase transition hover:bg-[#e6d8ba] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {status === "submitting" ? t.sending : t.submitBtn}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="space-y-6 rounded-2xl border border-[#D4C5A5]/20 bg-[#191817] p-7 sm:p-9">
              <h2 className="font-literary text-2xl text-[#F1EBDD]">
                {t.directChannels}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3 rounded-xl border border-[#D4C5A5]/15 bg-[#292725]/40 p-4">
                  <Mail className="h-5 w-5 text-[#D4C5A5]" />
                  <div>
                    <p className="text-[11px] tracking-wider text-[#D4C5A5] uppercase">
                      Author Desk
                    </p>
                    <p className="text-[#F1EBDD]">
                      <EditableText
                        value={activeSettings.contactEmail}
                        label="Author Contact Email"
                        onSave={async (next) => {
                          await saveSettings({
                            ...activeSettings,
                            contactEmail: next,
                          });
                        }}
                      />
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#D4C5A5]/15 bg-[#292725]/40 p-4">
                  <Mail className="h-5 w-5 text-[#D4C5A5]" />
                  <div>
                    <p className="text-[11px] tracking-wider text-[#D4C5A5] uppercase">
                      {t.enquiryTypes.publisher_media}
                    </p>
                    <p className="text-[#F1EBDD]">
                      <EditableText
                        value={activeSettings.publisherEmail}
                        label="Publisher Media Email"
                        onSave={async (next) => {
                          await saveSettings({
                            ...activeSettings,
                            publisherEmail: next,
                          });
                        }}
                      />
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#D4C5A5]/15 pt-6">
                <p className="text-xs tracking-[0.2em] text-[#D4C5A5] uppercase">
                  Social Channels
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {activeSettings.instagramUrl && (
                    <a
                      href={activeSettings.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/30 px-4 py-2 text-xs text-[#F1EBDD] hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span>Instagram</span>
                    </a>
                  )}
                  {activeSettings.youtubeUrl && (
                    <a
                      href={activeSettings.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/30 px-4 py-2 text-xs text-[#F1EBDD] hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                    >
                      <YoutubeIcon className="h-3.5 w-3.5" />
                      <span>YouTube</span>
                    </a>
                  )}
                  {activeSettings.goodreadsUrl && (
                    <a
                      href={activeSettings.goodreadsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/30 px-4 py-2 text-xs text-[#F1EBDD] hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Goodreads</span>
                    </a>
                  )}
                  <a
                    href="https://amazon.in/stores/Anurag-Verma/author/B0H7PH8QW4"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/30 px-4 py-2 text-xs text-[#F1EBDD] hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Amazon Author Page</span>
                  </a>
                </div>

                {editMode && (
                  <div className="mt-5 space-y-2 rounded-xl border border-[#D4C5A5]/20 bg-[#151515]/80 p-3 text-xs">
                    <p className="text-[10px] tracking-wider text-[#D4C5A5] uppercase">
                      Edit Social URLs:
                    </p>
                    <p>
                      Instagram:{" "}
                      <EditableText
                        value={activeSettings.instagramUrl}
                        label="Instagram URL"
                        onSave={async (next) => {
                          await saveSettings({
                            ...activeSettings,
                            instagramUrl: next,
                          });
                        }}
                      />
                    </p>
                    <p>
                      YouTube:{" "}
                      <EditableText
                        value={activeSettings.youtubeUrl}
                        label="YouTube URL"
                        onSave={async (next) => {
                          await saveSettings({
                            ...activeSettings,
                            youtubeUrl: next,
                          });
                        }}
                      />
                    </p>
                    <p>
                      Goodreads:{" "}
                      <EditableText
                        value={activeSettings.goodreadsUrl}
                        label="Goodreads URL"
                        onSave={async (next) => {
                          await saveSettings({
                            ...activeSettings,
                            goodreadsUrl: next,
                          });
                        }}
                      />
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
