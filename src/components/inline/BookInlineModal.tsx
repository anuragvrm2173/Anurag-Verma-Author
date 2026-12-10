"use client";

import React, { useState } from "react";
import { ImagePlus, Pencil, Save, X } from "lucide-react";
import { useAdminEdit } from "../AdminEditProvider";
import type { Book } from "@/lib/types";

export function BookInlineEditorButton({
  book,
  onSaved,
}: {
  book: Book;
  onSaved?: (saved: Book) => void;
}) {
  const { editMode, saveBook, uploadImage } = useAdminEdit();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Book>(book);
  const [edTab, setEdTab] = useState<"en" | "hi">("en");
  const [saving, setSaving] = useState(false);

  if (!editMode) return null;

  function handleOpen() {
    setDraft(structuredClone(book));
    setOpen(true);
  }

  async function handleUploadCover(
    side: "frontCoverUrl" | "backCoverUrl",
    file: File
  ) {
    const url = await uploadImage(file);
    if (!url) return;
    setDraft((prev) => ({
      ...prev,
      editions: {
        ...prev.editions,
        [edTab]: {
          ...prev.editions[edTab],
          [side]: url,
        },
      },
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const saved = await saveBook(draft);
      if (saved) {
        onSaved?.(saved);
        setOpen(false);
      }
    } finally {
      setSaving(false);
    }
  }

  const ed = draft.editions[edTab];
  const updateEd = (patch: Partial<typeof ed>) =>
    setDraft({
      ...draft,
      editions: {
        ...draft.editions,
        [edTab]: { ...ed, ...patch },
      },
    });

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#C2592B]/40 bg-[#FFF1E6] px-4 py-1.5 text-[11px] font-semibold tracking-wider text-[#C2592B] uppercase shadow-xs transition hover:bg-[#C2592B] hover:text-white"
      >
        <Pencil className="h-3 w-3" />
        <span>Edit Book, Covers & Purchase Links</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl space-y-5 overflow-y-auto rounded-2xl border border-[#D4C5A5]/35 bg-[#191817] p-6 text-[#F1EBDD] shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#D4C5A5]/15 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                  Live Book Editor
                </p>
                <h3 className="mt-0.5 font-literary text-2xl">
                  {draft.editions.en.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#D4C5A5]/25 p-1.5 text-[#F1EBDD]/70 hover:text-[#D4C5A5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                  Publication Status
                </label>
                <select
                  value={draft.status}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      status: e.target.value as Book["status"],
                    })
                  }
                  className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3 py-2 text-sm"
                >
                  <option value="published">Published</option>
                  <option value="coming_soon">Coming Soon</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                  Publisher Name
                </label>
                <input
                  type="text"
                  value={draft.publisherName}
                  onChange={(e) =>
                    setDraft({ ...draft, publisherName: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                  Genre (EN / HI)
                </label>
                <input
                  type="text"
                  value={draft.genre.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      genre: { ...draft.genre, en: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* Edition Selector */}
            <div className="inline-flex rounded-full border border-[#D4C5A5]/25 bg-[#151515] p-1 text-xs">
              <button
                type="button"
                onClick={() => setEdTab("en")}
                className={`rounded-full px-4 py-1.5 ${
                  edTab === "en"
                    ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                    : "text-[#F1EBDD]/75"
                }`}
              >
                English Edition
              </button>
              <button
                type="button"
                onClick={() => setEdTab("hi")}
                className={`rounded-full px-4 py-1.5 ${
                  edTab === "hi"
                    ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                    : "text-[#F1EBDD]/75"
                }`}
              >
                Hindi Edition (हिंदी)
              </button>
            </div>

            <div className="space-y-4 rounded-xl border border-[#D4C5A5]/15 bg-[#151515]/60 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Title
                  </label>
                  <input
                    type="text"
                    value={ed.title}
                    onChange={(e) => updateEd({ title: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={ed.subtitle}
                    onChange={(e) => updateEd({ subtitle: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    ISBN
                  </label>
                  <input
                    type="text"
                    value={ed.isbn}
                    onChange={(e) => updateEd({ isbn: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Date
                  </label>
                  <input
                    type="text"
                    value={ed.publicationDate}
                    onChange={(e) =>
                      updateEd({ publicationDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Pages
                  </label>
                  <input
                    type="text"
                    value={ed.pages}
                    onChange={(e) => updateEd({ pages: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Format
                  </label>
                  <input
                    type="text"
                    value={ed.format}
                    onChange={(e) => updateEd({ format: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={ed.description}
                  onChange={(e) => updateEd({ description: e.target.value })}
                  className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Author&apos;s Note
                  </label>
                  <textarea
                    rows={2}
                    value={ed.authorNote}
                    onChange={(e) => updateEd({ authorNote: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Sample Excerpt
                  </label>
                  <textarea
                    rows={2}
                    value={ed.sampleExcerpt}
                    onChange={(e) =>
                      updateEd({ sampleExcerpt: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Cover Uploads */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Front Cover URL / Upload
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={ed.frontCoverUrl}
                      onChange={(e) =>
                        updateEd({ frontCoverUrl: e.target.value })
                      }
                      className="flex-1 rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-xs"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D4C5A5]/35 px-3 py-2 text-[11px] text-[#D4C5A5] hover:bg-[#D4C5A5] hover:text-[#151515]">
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleUploadCover("frontCoverUrl", f);
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Back Cover URL / Upload
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={ed.backCoverUrl}
                      onChange={(e) =>
                        updateEd({ backCoverUrl: e.target.value })
                      }
                      placeholder="/uploads/back.jpg"
                      className="flex-1 rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-xs"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D4C5A5]/35 px-3 py-2 text-[11px] text-[#D4C5A5] hover:bg-[#D4C5A5] hover:text-[#151515]">
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleUploadCover("backCoverUrl", f);
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Amazon URL
                  </label>
                  <input
                    type="text"
                    value={ed.amazonUrl}
                    onChange={(e) => updateEd({ amazonUrl: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Flipkart URL
                  </label>
                  <input
                    type="text"
                    value={ed.flipkartUrl}
                    onChange={(e) => updateEd({ flipkartUrl: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Publisher Store URL
                  </label>
                  <input
                    type="text"
                    value={ed.publisherUrl}
                    onChange={(e) => updateEd({ publisherUrl: e.target.value })}
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#D4C5A5]/25 px-5 py-2 text-xs uppercase"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-2 text-xs font-semibold tracking-wider text-[#151515] uppercase"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save Book"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
