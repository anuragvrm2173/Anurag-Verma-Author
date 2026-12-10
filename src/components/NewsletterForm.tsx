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
      <div className="flex items-center gap-3 rounded-xl border border-[#D4C5A5]/35 bg-[#292725]/70 px-5 py-4 text-sm text-[#D4C5A5]">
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
            className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515]/80 px-4 py-3 text-sm text-[#F1EBDD] placeholder-[#F1EBDD]/40 focus:border-[#D4C5A5] focus:outline-none md:w-1/3"
          />
        )}
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.emailPlaceholder}
          className="w-full flex-1 rounded-lg border border-[#D4C5A5]/25 bg-[#151515]/80 px-4 py-3 text-sm text-[#F1EBDD] placeholder-[#F1EBDD]/40 focus:border-[#D4C5A5] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4C5A5] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase transition hover:bg-[#e6d8ba] disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" />
          <span>{buttonLabel || t.subscribeBtn}</span>
        </button>
      </div>
      {status === "error" && (
        <p className="text-xs text-rose-300">{errorMsg}</p>
      )}
    </form>
  );
}
