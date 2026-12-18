"use client";

import React, { useState } from "react";
import { BookOpen, CheckCircle2, Mail, Send } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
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
  const [website, setWebsite] = useState("");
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
        body: JSON.stringify({
          name,
          email,
          enquiryType,
          subject,
          message,
          website,
        }),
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
    <div className="cinematic-vignette py-10 text-[#1F1B18] sm:py-14 md:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#E5DACB] pb-12">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#C2592B] uppercase">
            <EditableCopy
              copyKey="contact.eyebrow"
              fallbackEn={UI_COPY.en.contact.eyebrow}
              fallbackHi={UI_COPY.hi.contact.eyebrow}
              label="Contact Eyebrow"
            />
          </p>
          <h1 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-6xl">
            <EditableCopy
              copyKey="contact.title"
              fallbackEn={UI_COPY.en.contact.title}
              fallbackHi={UI_COPY.hi.contact.title}
              label="Contact Page Title"
            />
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4E463F] sm:text-base">
            <EditableCopy
              copyKey="contact.subtitle"
              fallbackEn={UI_COPY.en.contact.subtitle}
              fallbackHi={UI_COPY.hi.contact.subtitle}
              label="Contact Page Subtitle"
              multiline
            />
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="literary-card rounded-3xl p-5 sm:p-10">
              {status === "done" ? (
                <div className="space-y-4 py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#2E6F5E]" />
                  <p className="font-literary text-2xl font-semibold text-[#1F1B18]">
                    {t.successMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="rounded-full border border-[#2E6F5E]/35 bg-[#EAF6F1] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#2E6F5E] uppercase hover:bg-[#2E6F5E] hover:text-white"
                  >
                    {locale === "hi" ? "एक और संदेश भेजें" : "Send Another Note"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#C2592B] uppercase">
                        {t.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#C2592B] uppercase">
                        {t.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#2B4C7E] uppercase">
                        {t.typeLabel}
                      </label>
                      <select
                        value={enquiryType}
                        onChange={(e) =>
                          setEnquiryType(
                            e.target.value as Enquiry["enquiryType"]
                          )
                        }
                        className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1B18] focus:border-[#2B4C7E] focus:bg-white focus:outline-none"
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
                      <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#2B4C7E] uppercase">
                        {t.subjectLabel}
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1B18] focus:border-[#2B4C7E] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website-hp">Website</label>
                    <input
                      id="contact-website-hp"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#2E6F5E] uppercase">
                      {t.messageLabel}
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1B18] focus:border-[#2E6F5E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs font-semibold text-[#9E3B52]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {status === "submitting" ? t.sending : t.submitBtn}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-6 rounded-3xl border border-[#DFD1BE] bg-gradient-to-br from-[#FFF6EB] via-white to-[#EEF4FC]/60 p-7 shadow-sm sm:p-9">
              <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                {t.directChannels}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3 rounded-xl border border-[#E8D7C3] bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF1E6] text-[#C2592B]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-[#C2592B] uppercase">
                      Author Desk
                    </p>
                    <p className="font-medium text-[#1F1B18]">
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

                <div className="flex items-center gap-3 rounded-xl border border-[#D4DFEE] bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FC] text-[#2B4C7E]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-[#2B4C7E] uppercase">
                      {t.enquiryTypes.publisher_media}
                    </p>
                    <p className="font-medium text-[#1F1B18]">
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

              <div className="border-t border-[#E5DACB] pt-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#9E3B52] uppercase">
                  Social Channels
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {activeSettings.instagramUrl && (
                    <a
                      href={activeSettings.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-4 py-2 text-xs font-semibold text-[#9E3B52] transition hover:bg-[#9E3B52] hover:text-white"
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
                      className="inline-flex items-center gap-2 rounded-full border border-[#C2592B]/30 bg-[#FFF1E6] px-4 py-2 text-xs font-semibold text-[#C2592B] transition hover:bg-[#C2592B] hover:text-white"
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
                      className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-4 py-2 text-xs font-semibold text-[#2E6F5E] transition hover:bg-[#2E6F5E] hover:text-white"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Goodreads</span>
                    </a>
                  )}
                  {activeSettings.xUrl && (
                    <a
                      href={activeSettings.xUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#6E6359]/30 bg-[#F4ECE0] px-4 py-2 text-xs font-semibold text-[#1F1B18] transition hover:bg-[#1F1B18] hover:text-white"
                    >
                      <span>X / Twitter</span>
                    </a>
                  )}
                  <a
                    href="https://amazon.in/stores/Anurag-Verma/author/B0H7PH8QW4"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-4 py-2 text-xs font-semibold text-[#2B4C7E] transition hover:bg-[#2B4C7E] hover:text-white"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Amazon Author Page</span>
                  </a>
                </div>

                {editMode && (
                  <div className="mt-5 space-y-2 rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] p-3 text-xs">
                    <p className="text-[10px] font-semibold tracking-wider text-[#C2592B] uppercase">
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
                    <p>
                      X / Twitter:{" "}
                      <EditableText
                        value={activeSettings.xUrl}
                        label="X / Twitter URL"
                        onSave={async (next) => {
                          await saveSettings({
                            ...activeSettings,
                            xUrl: next,
                          });
                        }}
                      />
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
