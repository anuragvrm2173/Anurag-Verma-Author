"use client";

import React, { useState } from "react";
import { ImagePlus, Save, Upload, X } from "lucide-react";
import { useAdminEdit } from "../AdminEditProvider";
import { SmartImage } from "../SmartImage";
import { useDialogA11y } from "@/lib/useDialogA11y";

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
  const dialogRef = useDialogA11y(open, () => setOpen(false));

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
      <SmartImage
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 92vw, 480px"
        className={className}
      />

      {editMode && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setUrlDraft(src);
            setOpen(true);
          }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#1F1B18]/40 text-white opacity-0 transition hover:opacity-100"
        >
          <span className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase">
            <ImagePlus className="h-4 w-4" />
            <span>Change {label}</span>
          </span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Update ${label}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1B18]/45 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg space-y-5 rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 text-[#1F1B18] shadow-[0_28px_70px_-20px_rgba(31,27,24,0.3)] sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#E5DACB] pb-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                  Visual Media Editor
                </p>
                <h4 className="mt-0.5 font-literary text-2xl font-semibold text-[#1F1B18]">
                  Update {label}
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

            <div className="rounded-2xl border border-dashed border-[#C2592B]/40 bg-[#FFF6EB] p-6 text-center">
              <Upload className="mx-auto h-7 w-7 text-[#C2592B]" />
              <p className="mt-2 text-xs text-[#4E463F]">
                Upload an image from your computer or phone
              </p>
              <label className="gold-shimmer-btn mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase">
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
              <label className="block text-[11px] font-semibold tracking-wider text-[#2B4C7E] uppercase">
                Or paste image URL / path
              </label>
              <input
                type="text"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="/uploads/my-cover.jpg"
                className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F1B18] focus:border-[#2B4C7E] focus:bg-white focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-2 text-xs font-medium text-[#4E463F] uppercase hover:border-[#C2592B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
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
