"use client";

import React, { useState } from "react";
import { Pencil, Save, X } from "lucide-react";
import { useAdminEdit } from "../AdminEditProvider";
import { useLocale } from "../LocaleProvider";
import { getBilingualCopy, pickText } from "@/lib/i18n";
import { useDialogA11y } from "@/lib/useDialogA11y";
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
  const dialogRef = useDialogA11y(open, () => setOpen(false));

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
        className={`group/edit relative inline cursor-pointer rounded outline-1 outline-dashed outline-[#C2592B]/50 transition hover:bg-[#FFF1E6]/80 hover:outline-[#C2592B] ${className}`}
      >
        {display}
        <Pencil className="ml-1.5 inline h-3 w-3 text-[#C2592B] opacity-75 group-hover/edit:opacity-100" />
      </span>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Live Bilingual Edit: ${label}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1B18]/45 p-4 font-sans text-base not-italic tracking-normal normal-case backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(false);
          }}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl"
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 text-[#1F1B18] shadow-[0_28px_70px_-20px_rgba(31,27,24,0.3)] sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#E5DACB] pb-3">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                    Live Bilingual Edit
                  </p>
                  <h4 className="mt-0.5 font-literary text-2xl font-semibold text-[#1F1B18]">
                    {label}
                  </h4>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-1.5 text-[#7A6F64] transition hover:border-[#C2592B] hover:text-[#C2592B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#2B4C7E] uppercase">
                    English
                  </label>
                  {multiline ? (
                    <textarea
                      rows={4}
                      value={draft.en}
                      onChange={(e) => setDraft({ ...draft, en: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3.5 py-2.5 text-sm leading-relaxed text-[#1F1B18] focus:border-[#2B4C7E] focus:bg-white focus:outline-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={draft.en}
                      onChange={(e) => setDraft({ ...draft, en: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F1B18] focus:border-[#2B4C7E] focus:bg-white focus:outline-none"
                    />
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#C2592B] uppercase">
                    Hindi (हिंदी)
                  </label>
                  {multiline ? (
                    <textarea
                      rows={4}
                      value={draft.hi}
                      onChange={(e) => setDraft({ ...draft, hi: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3.5 py-2.5 text-sm leading-relaxed text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={draft.hi}
                      onChange={(e) => setDraft({ ...draft, hi: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
                    />
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-5 py-2 text-xs font-medium tracking-wider text-[#4E463F] uppercase hover:border-[#C2592B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saving ? "Saving..." : "Save Change"}</span>
                </button>
              </div>
            </form>
          </div>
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
  const singleDialogRef = useDialogA11y(open, () => setOpen(false));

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
        className={`group/edit relative inline cursor-pointer rounded outline-1 outline-dashed outline-[#C2592B]/50 transition hover:bg-[#FFF1E6]/80 hover:outline-[#C2592B] ${className}`}
      >
        {value}
        <Pencil className="ml-1.5 inline h-3 w-3 text-[#C2592B] opacity-75 group-hover/edit:opacity-100" />
      </span>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Live Inline Edit: ${label}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1B18]/45 p-4 font-sans text-base not-italic tracking-normal normal-case backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(false);
          }}
        >
          <div
            ref={singleDialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl"
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 text-[#1F1B18] shadow-[0_28px_70px_-20px_rgba(31,27,24,0.3)] sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#E5DACB] pb-3">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                    Live Inline Edit
                  </p>
                  <h4 className="mt-0.5 font-literary text-2xl font-semibold text-[#1F1B18]">
                    {label}
                  </h4>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-1.5 text-[#7A6F64] transition hover:border-[#C2592B] hover:text-[#C2592B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {multiline ? (
                <textarea
                  rows={10}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm leading-relaxed text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
                />
              ) : (
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
                />
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-5 py-2 text-xs font-medium tracking-wider text-[#4E463F] uppercase hover:border-[#C2592B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saving ? "Saving..." : "Save Change"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
