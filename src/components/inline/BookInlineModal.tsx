"use client";

import React, { useState } from "react";
import { ImagePlus, Pencil, Save, X } from "lucide-react";
import { useAdminEdit } from "../AdminEditProvider";
import { useDialogA11y } from "@/lib/useDialogA11y";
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
  const dialogRef = useDialogA11y(open, () => setOpen(false));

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

  const inputCls =
    "w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none";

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
          aria-label={`Live Book Editor: ${draft.editions.en.title}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1B18]/45 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl"
          >
            <form
              onSubmit={handleSubmit}
              className="max-h-[90vh] space-y-5 overflow-y-auto rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 text-[#1F1B18] shadow-[0_28px_70px_-20px_rgba(31,27,24,0.3)] sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#E5DACB] pb-3">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                    Live Book Editor
                  </p>
                  <h3 className="mt-0.5 font-literary text-2xl font-semibold text-[#1F1B18]">
                    {draft.editions.en.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close book editor"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-1.5 text-[#7A6F64] transition hover:border-[#C2592B] hover:text-[#C2592B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                    className={inputCls}
                  >
                    <option value="published">Published</option>
                    <option value="coming_soon">Coming Soon</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
                    Publisher Name
                  </label>
                  <input
                    type="text"
                    value={draft.publisherName}
                    onChange={(e) =>
                      setDraft({ ...draft, publisherName: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
                    Genre (EN)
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
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Edition Selector */}
              <div className="inline-flex rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setEdTab("en")}
                  className={`rounded-full px-4 py-1.5 transition ${
                    edTab === "en"
                      ? "bg-white font-semibold text-[#1F1B18] shadow-xs"
                      : "text-[#4E463F]"
                  }`}
                >
                  English Edition
                </button>
                <button
                  type="button"
                  onClick={() => setEdTab("hi")}
                  className={`rounded-full px-4 py-1.5 transition ${
                    edTab === "hi"
                      ? "bg-white font-semibold text-[#1F1B18] shadow-xs"
                      : "text-[#4E463F]"
                  }`}
                >
                  Hindi Edition (हिंदी)
                </button>
              </div>

              <div className="space-y-4 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0]/75 p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
                      Title
                    </label>
                    <input
                      type="text"
                      value={ed.title}
                      onChange={(e) => updateEd({ title: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={ed.subtitle}
                      onChange={(e) => updateEd({ subtitle: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-5">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      ISBN
                    </label>
                    <input
                      type="text"
                      value={ed.isbn}
                      onChange={(e) => updateEd({ isbn: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Date
                    </label>
                    <input
                      type="text"
                      value={ed.publicationDate}
                      onChange={(e) =>
                        updateEd({ publicationDate: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Pages
                    </label>
                    <input
                      type="text"
                      value={ed.pages}
                      onChange={(e) => updateEd({ pages: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Format
                    </label>
                    <input
                      type="text"
                      value={ed.format}
                      onChange={(e) => updateEd({ format: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#2E6F5E] uppercase">
                      Price Display
                    </label>
                    <input
                      type="text"
                      value={ed.priceDisplay}
                      placeholder="₹299"
                      onChange={(e) =>
                        updateEd({ priceDisplay: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#2E6F5E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={ed.description}
                    onChange={(e) => updateEd({ description: e.target.value })}
                    className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Author&apos;s Note
                    </label>
                    <textarea
                      rows={2}
                      value={ed.authorNote}
                      onChange={(e) =>
                        updateEd({ authorNote: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Sample Excerpt
                    </label>
                    <textarea
                      rows={2}
                      value={ed.sampleExcerpt}
                      onChange={(e) =>
                        updateEd({ sampleExcerpt: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Cover Uploads */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#9E3B52] uppercase">
                      Front Cover URL / Upload
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={ed.frontCoverUrl}
                        onChange={(e) =>
                          updateEd({ frontCoverUrl: e.target.value })
                        }
                        className="flex-1 rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-xs text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#C2592B]/35 bg-[#FFF1E6] px-3 py-2 text-[11px] font-semibold text-[#C2592B] transition hover:bg-[#C2592B] hover:text-white">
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
                    <label className="mb-1 block text-[11px] font-semibold text-[#9E3B52] uppercase">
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
                        className="flex-1 rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-xs text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#C2592B]/35 bg-[#FFF1E6] px-3 py-2 text-[11px] font-semibold text-[#C2592B] transition hover:bg-[#C2592B] hover:text-white">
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
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Amazon URL
                    </label>
                    <input
                      type="text"
                      value={ed.amazonUrl}
                      onChange={(e) => updateEd({ amazonUrl: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-xs text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Flipkart URL
                    </label>
                    <input
                      type="text"
                      value={ed.flipkartUrl}
                      onChange={(e) => updateEd({ flipkartUrl: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-xs text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Publisher Store URL
                    </label>
                    <input
                      type="text"
                      value={ed.publisherUrl}
                      onChange={(e) =>
                        updateEd({ publisherUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-xs text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-5 py-2 text-xs font-medium text-[#4E463F] uppercase hover:border-[#C2592B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saving ? "Saving..." : "Save Book"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
