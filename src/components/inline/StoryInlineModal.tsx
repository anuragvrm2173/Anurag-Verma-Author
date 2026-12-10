"use client";

import React, { useState } from "react";
import { Pencil, Plus, Save, X } from "lucide-react";
import { useAdminEdit } from "../AdminEditProvider";
import { STORY_CATEGORIES } from "@/lib/i18n";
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
    coverAccent: "#D4C5A5",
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl space-y-4 overflow-y-auto rounded-2xl border border-[#D4C5A5]/35 bg-[#191817] p-6 text-[#F1EBDD] shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#D4C5A5]/15 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                  Reading Room Live Editor
                </p>
                <h3 className="mt-0.5 font-literary text-2xl">
                  {mode === "create" ? "Publish New Writing" : draft.title}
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

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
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
                  className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi (हिंदी)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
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
                  className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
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
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                  Date
                </label>
                <input
                  type="date"
                  value={draft.publishedDate}
                  onChange={(e) =>
                    setDraft({ ...draft, publishedDate: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) =>
                    setDraft({ ...draft, title: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                  URL Slug
                </label>
                <input
                  type="text"
                  required
                  value={draft.slug}
                  onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                  className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                Subtitle
              </label>
              <input
                type="text"
                value={draft.subtitle}
                onChange={(e) =>
                  setDraft({ ...draft, subtitle: e.target.value })
                }
                className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                Short Excerpt
              </label>
              <textarea
                rows={2}
                value={draft.excerpt}
                onChange={(e) =>
                  setDraft({ ...draft, excerpt: e.target.value })
                }
                className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                Story / Poem Body
              </label>
              <textarea
                rows={10}
                required
                value={draft.content}
                onChange={(e) =>
                  setDraft({ ...draft, content: e.target.value })
                }
                className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-4 py-3 font-literary text-base leading-relaxed"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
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
                <span>{saving ? "Saving..." : "Save Story"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
