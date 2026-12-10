"use client";

import React, { useState } from "react";
import { Pencil, Save, X } from "lucide-react";
import { useAdminEdit } from "../AdminEditProvider";
import { useLocale } from "../LocaleProvider";
import { getBilingualCopy, pickText } from "@/lib/i18n";
import type { BilingualText } from "@/lib/types";

export function EditableBilingual({
  value,
  label,
  multiline = false,
  onSave,
  className = "",
  prefix = "",
  suffix = "",
}: {
  value: BilingualText;
  label: string;
  multiline?: boolean;
  onSave: (next: BilingualText) => Promise<void> | void;
  className?: string;
  prefix?: string;
  suffix?: string;
}) {
  const { editMode } = useAdminEdit();
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<BilingualText>(value);
  const [saving, setSaving] = useState(false);

  const display = `${prefix}${pickText(value, locale)}${suffix}`;

  if (!editMode) {
    return <span className={className}>{display}</span>;
  }

  function handleOpen(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDraft({ en: value.en, hi: value.hi });
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(draft);
      setOpen(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <span
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleOpen(e as unknown as React.MouseEvent);
        }}
        title={`Click to edit: ${label}`}
        className={`group/edit relative inline cursor-pointer rounded outline-1 outline-dashed outline-[#D4C5A5]/45 transition hover:bg-[#D4C5A5]/10 hover:outline-[#D4C5A5] ${className}`}
      >
        {display}
        <Pencil className="ml-1.5 inline h-3 w-3 text-[#D4C5A5] opacity-70 group-hover/edit:opacity-100" />
      </span>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 font-sans text-base not-italic tracking-normal normal-case backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(false);
          }}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl space-y-5 rounded-2xl border border-[#D4C5A5]/35 bg-[#191817] p-6 text-[#F1EBDD] shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#D4C5A5]/15 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                  Live Bilingual Edit
                </p>
                <h4 className="mt-0.5 font-literary text-2xl text-[#F1EBDD]">
                  {label}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#D4C5A5]/25 p-1.5 text-[#F1EBDD]/70 hover:text-[#D4C5A5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] tracking-wider text-[#D4C5A5] uppercase">
                  English
                </label>
                {multiline ? (
                  <textarea
                    rows={4}
                    value={draft.en}
                    onChange={(e) => setDraft({ ...draft, en: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3.5 py-2.5 text-sm leading-relaxed text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                  />
                ) : (
                  <input
                    type="text"
                    value={draft.en}
                    onChange={(e) => setDraft({ ...draft, en: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3.5 py-2.5 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                  />
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] tracking-wider text-[#D4C5A5] uppercase">
                  Hindi (हिंदी)
                </label>
                {multiline ? (
                  <textarea
                    rows={4}
                    value={draft.hi}
                    onChange={(e) => setDraft({ ...draft, hi: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3.5 py-2.5 text-sm leading-relaxed text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                  />
                ) : (
                  <input
                    type="text"
                    value={draft.hi}
                    onChange={(e) => setDraft({ ...draft, hi: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3.5 py-2.5 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                  />
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#D4C5A5]/25 px-5 py-2 text-xs tracking-wider text-[#F1EBDD]/80 uppercase"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-2 text-xs font-semibold tracking-wider text-[#151515] uppercase hover:bg-[#e6d8ba] disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save Change"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export function EditableCopy({
  copyKey,
  fallbackEn,
  fallbackHi,
  label,
  multiline = false,
  className = "",
}: {
  copyKey: string;
  fallbackEn: string;
  fallbackHi: string;
  label: string;
  multiline?: boolean;
  className?: string;
}) {
  const { settings, saveCopyOverride } = useAdminEdit();
  const value = getBilingualCopy(settings, copyKey, fallbackEn, fallbackHi);
  return (
    <EditableBilingual
      value={value}
      label={label}
      multiline={multiline}
      className={className}
      onSave={async (next) => {
        await saveCopyOverride(copyKey, next);
      }}
    />
  );
}

export function EditableText({
  value,
  label,
  multiline = false,
  onSave,
  className = "",
}: {
  value: string;
  label: string;
  multiline?: boolean;
  onSave: (next: string) => Promise<void> | void;
  className?: string;
}) {
  const { editMode } = useAdminEdit();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);

  if (!editMode) {
    return <span className={className}>{value}</span>;
  }

  function handleOpen(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDraft(value);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(draft);
      setOpen(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <span
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleOpen(e as unknown as React.MouseEvent);
        }}
        title={`Click to edit: ${label}`}
        className={`group/edit relative inline cursor-pointer rounded outline-1 outline-dashed outline-[#D4C5A5]/45 transition hover:bg-[#D4C5A5]/10 hover:outline-[#D4C5A5] ${className}`}
      >
        {value}
        <Pencil className="ml-1.5 inline h-3 w-3 text-[#D4C5A5] opacity-70 group-hover/edit:opacity-100" />
      </span>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 font-sans text-base not-italic tracking-normal normal-case backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(false);
          }}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl space-y-5 rounded-2xl border border-[#D4C5A5]/35 bg-[#191817] p-6 text-[#F1EBDD] shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#D4C5A5]/15 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                  Live Inline Edit
                </p>
                <h4 className="mt-0.5 font-literary text-2xl text-[#F1EBDD]">
                  {label}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#D4C5A5]/25 p-1.5 text-[#F1EBDD]/70 hover:text-[#D4C5A5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {multiline ? (
              <textarea
                rows={10}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-4 py-3 text-sm leading-relaxed text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
              />
            ) : (
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-4 py-3 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
              />
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#D4C5A5]/25 px-5 py-2 text-xs tracking-wider text-[#F1EBDD]/80 uppercase"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-2 text-xs font-semibold tracking-wider text-[#151515] uppercase hover:bg-[#e6d8ba] disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save Change"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
