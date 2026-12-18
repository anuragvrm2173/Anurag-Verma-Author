"use client";

import React, { useState } from "react";
import { Pencil, Plus, Save, X } from "lucide-react";
import { useAdminEdit } from "../AdminEditProvider";
import { STORY_CATEGORIES } from "@/lib/i18n";
import { useDialogA11y } from "@/lib/useDialogA11y";
import type { Story, StoryCategory } from "@/lib/types";

export function StoryInlineEditorButton({
  story,
  mode = "edit",
  onSaved,
}: {
  story?: Story;
  mode?: "edit" | "create";
  onSaved?: (saved: Story) => void;
}) {
  const { editMode, saveStory } = useAdminEdit();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const dialogRef = useDialogA11y(open, () => setOpen(false));

  const emptyStory: Story = {
    id: "",
    slug: "new-story",
    language: "en",
    category: "short_stories",
    title: "",
    subtitle: "",
    excerpt: "",
    content: "",
    readingTimeMinutes: 3,
    publishedDate: "2026-12-10",
    isPublished: true,
    featured: false,
    views: 0,
    coverAccent: "#C2592B",
    createdAt: "",
    updatedAt: "",
  };

  const [draft, setDraft] = useState<Story>(story || emptyStory);

  if (!editMode) return null;

  function handleOpen() {
    const nowIso = new Date().toISOString();
    setDraft(
      story
        ? structuredClone(story)
        : {
            ...emptyStory,
            slug: `story-${Date.now().toString().slice(-5)}`,
            publishedDate: nowIso.slice(0, 10),
            createdAt: nowIso,
            updatedAt: nowIso,
          }
    );
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const words = draft.content.trim().split(/\s+/).filter(Boolean).length;
      const saved = await saveStory({
        ...draft,
        readingTimeMinutes: Math.max(1, Math.ceil(words / 180)),
      });
      if (saved) {
        onSaved?.(saved);
        setOpen(false);
      }
    } finally {
      setSaving(false);
    }
  }

  const inputCls =
    "w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none";

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#C2592B]/40 bg-[#FFF1E6] px-4 py-1.5 text-[11px] font-semibold tracking-wider text-[#C2592B] uppercase shadow-xs transition hover:bg-[#C2592B] hover:text-white"
      >
        {mode === "create" ? (
          <>
            <Plus className="h-3.5 w-3.5" />
            <span>Write New Story</span>
          </>
        ) : (
          <>
            <Pencil className="h-3 w-3" />
            <span>Edit Story</span>
          </>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={mode === "create" ? "Publish New Writing" : `Edit ${draft.title}`}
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
              className="max-h-[90vh] space-y-4 overflow-y-auto rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 text-[#1F1B18] shadow-[0_28px_70px_-20px_rgba(31,27,24,0.3)] sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#E5DACB] pb-3">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                    Reading Room Live Editor
                  </p>
                  <h3 className="mt-0.5 font-literary text-2xl font-semibold text-[#1F1B18]">
                    {mode === "create" ? "Publish New Writing" : draft.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close story editor"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-1.5 text-[#7A6F64] transition hover:border-[#C2592B] hover:text-[#C2592B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
                    Language
                  </label>
                  <select
                    value={draft.language}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        language: e.target.value as "en" | "hi",
                      })
                    }
                    className={inputCls}
                  >
                    <option value="en">English</option>
                    <option value="hi">Hindi (हिंदी)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
                    Category
                  </label>
                  <select
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        category: e.target.value as StoryCategory,
                      })
                    }
                    className={inputCls}
                  >
                    {(Object.keys(STORY_CATEGORIES) as StoryCategory[]).map(
                      (cat) => (
                        <option key={cat} value={cat}>
                          {STORY_CATEGORIES[cat].en}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
                    Date
                  </label>
                  <input
                    type="date"
                    value={draft.publishedDate}
                    onChange={(e) =>
                      setDraft({ ...draft, publishedDate: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) =>
                      setDraft({ ...draft, title: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.slug}
                    onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={draft.subtitle}
                  onChange={(e) =>
                    setDraft({ ...draft, subtitle: e.target.value })
                  }
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                  Short Excerpt
                </label>
                <textarea
                  rows={2}
                  value={draft.excerpt}
                  onChange={(e) =>
                    setDraft({ ...draft, excerpt: e.target.value })
                  }
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#2E6F5E] uppercase">
                  Story / Poem Body
                </label>
                <textarea
                  rows={10}
                  required
                  value={draft.content}
                  onChange={(e) =>
                    setDraft({ ...draft, content: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 font-literary text-base leading-relaxed text-[#1F1B18] focus:border-[#2E6F5E] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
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
                  <span>{saving ? "Saving..." : "Save Story"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
