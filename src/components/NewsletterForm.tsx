"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { UI_COPY } from "@/lib/i18n";

export function NewsletterForm({
  compact = false,
  bookInterest = "",
  buttonLabel,
}: {
  compact?: boolean;
  bookInterest?: string;
  buttonLabel?: string;
}) {
  const { locale } = useLocale();
  const t = UI_COPY[locale].newsletter;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          preferredLanguage: locale,
          bookInterest,
          website,
        }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Unable to subscribe.");
      }
      setStatus("done");
      setEmail("");
      setName("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-[#2E6F5E]/30 bg-[#EAF6F1] px-5 py-4 text-sm font-medium text-[#2E6F5E]">
        <CheckCircle2 className="h-5 w-5 shrink-0" />
        <span>
          {bookInterest
            ? locale === "hi"
              ? "आपको इस पुस्तक के विमोचन की प्रतीक्षा सूची में जोड़ लिया गया है।"
              : "You're on the release waitlist — we'll notify you on launch."
            : t.subscribedMsg}
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="newsletter-website-hp">Website</label>
        <input
          id="newsletter-website-hp"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div
        className={`flex flex-col gap-3 ${
          compact ? "sm:flex-row" : "md:flex-row"
        }`}
      >
        {!compact && (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-4 py-3 text-sm text-[#1F1B18] placeholder-[#9B8F82] focus:border-[#C2592B] focus:outline-none md:w-1/3"
          />
        )}
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.emailPlaceholder}
          className="w-full flex-1 rounded-xl border border-[#DFD1BE] bg-white px-4 py-3 text-sm text-[#1F1B18] placeholder-[#9B8F82] focus:border-[#C2592B] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="gold-shimmer-btn inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" />
          <span>{buttonLabel || t.subscribeBtn}</span>
        </button>
      </div>
      {status === "error" && (
        <p className="text-xs font-medium text-[#9E3B52]">{errorMsg}</p>
      )}
    </form>
  );
}
