"use client";

import React, { useState } from "react";
import { ImagePlus, Save, Upload, X } from "lucide-react";
import { useAdminEdit } from "../AdminEditProvider";

export function EditableImage({
  src,
  alt,
  label,
  className = "",
  onSave,
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  onSave: (nextUrl: string) => Promise<void> | void;
}) {
  const { editMode, uploadImage } = useAdminEdit();
  const [open, setOpen] = useState(false);
  const [urlDraft, setUrlDraft] = useState(src);
  const [busy, setBusy] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const uploaded = await uploadImage(file);
      if (uploaded) {
        await onSave(uploaded);
        setUrlDraft(uploaded);
        setOpen(false);
      }
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  async function handleUrlSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await onSave(urlDraft);
      setOpen(false);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative h-full w-full">
      <img src={src} alt={alt} className={className} />

      {editMode && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setUrlDraft(src);
            setOpen(true);
          }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/55 text-[#F1EBDD] opacity-0 transition hover:opacity-100"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5] bg-[#151515]/90 px-4 py-2 text-xs font-semibold tracking-wider text-[#D4C5A5] uppercase">
            <ImagePlus className="h-4 w-4" />
            <span>Change {label}</span>
          </span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg space-y-5 rounded-2xl border border-[#D4C5A5]/35 bg-[#191817] p-6 text-[#F1EBDD] shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#D4C5A5]/15 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                  Visual Media Editor
                </p>
                <h4 className="mt-0.5 font-literary text-2xl">
                  Update {label}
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

            <div className="rounded-xl border border-dashed border-[#D4C5A5]/35 bg-[#292725]/40 p-6 text-center">
              <Upload className="mx-auto h-7 w-7 text-[#D4C5A5]" />
              <p className="mt-2 text-xs text-[#F1EBDD]/75">
                Upload an image from your computer or phone
              </p>
              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4C5A5] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#151515] uppercase hover:bg-[#e6d8ba]">
                <ImagePlus className="h-3.5 w-3.5" />
                <span>{busy ? "Uploading..." : "Upload Image"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <form onSubmit={handleUrlSubmit} className="space-y-3">
              <label className="block text-[11px] tracking-wider text-[#D4C5A5] uppercase">
                Or paste image URL / path
              </label>
              <input
                type="text"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="/uploads/my-cover.jpg"
                className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3.5 py-2.5 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#D4C5A5]/25 px-4 py-2 text-xs uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D4C5A5] px-5 py-2 text-xs font-semibold tracking-wider text-[#151515] uppercase"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Apply URL</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
