"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Check,
  ExternalLink,
  Feather,
  ImagePlus,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Save,
  Settings,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { useAdminEdit } from "./AdminEditProvider";
import type {
  Book,
  Enquiry,
  JourneyMilestone,
  ReaderReview,
  SiteSettings,
  Story,
  StoryCategory,
  Subscriber,
} from "@/lib/types";
import { STORY_CATEGORIES } from "@/lib/i18n";

interface AnalyticsSummary {
  visits: number;
  totalStoryViews: number;
  bookCount: number;
  storyCount: number;
  unreadEnquiries: number;
  subscriberCount: number;
}

interface UploadedFile {
  name: string;
  url: string;
}

type AdminTab =
  | "overview"
  | "books"
  | "stories"
  | "media"
  | "settings"
  | "messages";

export function AdminDashboardClient({
  initiallyAuthenticated,
  initialSettings,
  initialBooks,
  initialStories,
  initialJourney,
  initialReviews,
  initialEnquiries,
  initialSubscribers,
  initialAnalytics,
  initialUploads,
}: {
  initiallyAuthenticated: boolean;
  initialSettings: SiteSettings;
  initialBooks: Book[];
  initialStories: Story[];
  initialJourney: JourneyMilestone[];
  initialReviews: ReaderReview[];
  initialEnquiries: Enquiry[];
  initialSubscribers: Subscriber[];
  initialAnalytics: AnalyticsSummary;
  initialUploads: UploadedFile[];
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const { setEditMode, setIsAdmin, setSettings: setGlobalSettings } = useAdminEdit();
  const [authenticated, setAuthenticated] = useState(initiallyAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>("overview");
  const [toast, setToast] = useState("");
  const [savingAction, setSavingAction] = useState(false);

  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [stories, setStories] = useState<Story[]>(initialStories);
  const [journey, setJourney] = useState<JourneyMilestone[]>(initialJourney);
  const [reviews, setReviews] = useState<ReaderReview[]>(initialReviews);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [subscribers, setSubscribers] =
    useState<Subscriber[]>(initialSubscribers);
  const [analytics, setAnalytics] =
    useState<AnalyticsSummary>(initialAnalytics);
  const [uploads, setUploads] = useState<UploadedFile[]>(initialUploads);

  // Active editing items
  const [editingBook, setEditingBook] = useState<Book | null>(
    initialBooks[0] ?? null
  );
  const [bookEditionTab, setBookEditionTab] = useState<"en" | "hi">("en");
  const [editingStory, setEditingStory] = useState<Story | null>(
    initialStories[0] ?? null
  );
  const [uploading, setUploading] = useState(false);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  }

  async function refreshAllData() {
    const [sRes, bRes, stRes, jRes, rRes, eRes, subRes, aRes, uRes] =
      await Promise.all([
        fetch("/api/settings"),
        fetch("/api/books"),
        fetch("/api/stories?all=true"),
        fetch("/api/journey"),
        fetch("/api/reviews"),
        fetch("/api/enquiries"),
        fetch("/api/subscribers"),
        fetch("/api/analytics"),
        fetch("/api/upload"),
      ]);
    if (sRes.ok) setSettings(await sRes.json());
    if (bRes.ok) {
      const b = (await bRes.json()) as Book[];
      setBooks(b);
      if (!editingBook && b[0]) setEditingBook(b[0]);
    }
    if (stRes.ok) {
      const st = (await stRes.json()) as Story[];
      setStories(st);
      if (!editingStory && st[0]) setEditingStory(st[0]);
    }
    if (jRes.ok) setJourney(await jRes.json());
    if (rRes.ok) setReviews(await rRes.json());
    if (eRes.ok) setEnquiries(await eRes.json());
    if (subRes.ok) setSubscribers(await subRes.json());
    if (aRes.ok) setAnalytics(await aRes.json());
    if (uRes.ok) setUploads(await uRes.json());
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, includeSnapshot: true }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Invalid password");
      }
      const data = (await res.json()) as {
        authenticated: boolean;
        snapshot?: {
          settings: SiteSettings;
          books: Book[];
          stories: Story[];
          journey: JourneyMilestone[];
          reviews: ReaderReview[];
          enquiries: Enquiry[];
          subscribers: Subscriber[];
          analytics: AnalyticsSummary;
          uploads: UploadedFile[];
        };
      };
      if (data.snapshot) {
        setSettings(data.snapshot.settings);
        setGlobalSettings(data.snapshot.settings);
        setBooks(data.snapshot.books);
        setEditingBook(data.snapshot.books[0] ?? null);
        setStories(data.snapshot.stories);
        setEditingStory(data.snapshot.stories[0] ?? null);
        setJourney(data.snapshot.journey);
        setReviews(data.snapshot.reviews);
        setEnquiries(data.snapshot.enquiries);
        setSubscribers(data.snapshot.subscribers);
        setAnalytics(data.snapshot.analytics);
        setUploads(data.snapshot.uploads);
      } else {
        await refreshAllData();
      }
      setIsAdmin(true);
      setAuthenticated(true);
      setPassword("");
      startTransition(() => {
        router.refresh();
      });
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsAdmin(false);
    setAuthenticated(false);
    startTransition(() => {
      router.refresh();
    });
  }

  function launchVisualEditor() {
    setEditMode(true);
    router.push("/");
  }

  // Book actions
  function createBlankBook() {
    const now = new Date().toISOString();
    const blank: Book = {
      id: "",
      slug: `new-book-${Date.now().toString().slice(-4)}`,
      status: "coming_soon",
      featured: false,
      sortOrder: books.length + 1,
      genre: { en: "Literary Fiction", hi: "साहित्यिक कथा" },
      publisherName: settings.publisherName.en,
      publisherWebsite: settings.publisherWebsite,
      editions: {
        en: {
          language: "en",
          enabled: true,
          title: "Untitled Book",
          subtitle: "Subtitle",
          isbn: "Pending",
          publicationDate: "2027",
          pages: "200 Pages",
          format: "Paperback",
          description: "",
          authorNote: "",
          sampleExcerpt: "",
          frontCoverUrl: "/images/book-missing-chapters.jpg",
          backCoverUrl: "",
          amazonUrl: "",
          flipkartUrl: "",
          publisherUrl: "",
          priceDisplay: "",
        },
        hi: {
          language: "hi",
          enabled: true,
          title: "शीर्षक (हिंदी)",
          subtitle: "उपशीर्षक",
          isbn: "शीघ्र",
          publicationDate: "2027",
          pages: "200 पृष्ठ",
          format: "पेपरबैक",
          description: "",
          authorNote: "",
          sampleExcerpt: "",
          frontCoverUrl: "/images/book-missing-chapters.jpg",
          backCoverUrl: "",
          amazonUrl: "",
          flipkartUrl: "",
          publisherUrl: "",
          priceDisplay: "",
        },
      },
      createdAt: now,
      updatedAt: now,
    };
    setEditingBook(blank);
  }

  async function handleSaveBook(e: React.FormEvent) {
    e.preventDefault();
    if (!editingBook) return;
    setSavingAction(true);
    try {
      const res = await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingBook),
      });
      if (res.ok) {
        const saved = (await res.json()) as Book;
        setEditingBook(saved);
        setBooks((prev) => {
          const exists = prev.some((b) => b.id === saved.id);
          const next = exists
            ? prev.map((b) => (b.id === saved.id ? saved : b))
            : [...prev, saved];
          return next.sort((a, b) => a.sortOrder - b.sortOrder);
        });
        showToast("Book saved successfully.");
        startTransition(() => router.refresh());
      } else {
        showToast("Failed to save book. Check slug & English title.");
      }
    } finally {
      setSavingAction(false);
    }
  }

  async function handleDeleteBook(id: string) {
    if (!confirm("Delete this book from the website?")) return;
    setSavingAction(true);
    try {
      const res = await fetch(`/api/books?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setBooks((prev) => {
          const next = prev.filter((b) => b.id !== id);
          setEditingBook(next[0] ?? null);
          return next;
        });
        showToast("Book deleted.");
        startTransition(() => router.refresh());
      }
    } finally {
      setSavingAction(false);
    }
  }

  // Story actions
  function createBlankStory() {
    const now = new Date().toISOString();
    const blank: Story = {
      id: "",
      slug: `story-${Date.now().toString().slice(-5)}`,
      language: "en",
      category: "short_stories",
      title: "New Literary Piece",
      subtitle: "",
      excerpt: "",
      content: "",
      readingTimeMinutes: 3,
      publishedDate: now.slice(0, 10),
      isPublished: true,
      featured: false,
      views: 0,
      coverAccent: "#D4C5A5",
      createdAt: now,
      updatedAt: now,
    };
    setEditingStory(blank);
  }

  async function handleSaveStory(e: React.FormEvent) {
    e.preventDefault();
    if (!editingStory) return;
    setSavingAction(true);
    try {
      const wordCount = editingStory.content.trim().split(/\s+/).length;
      const estMinutes = Math.max(1, Math.ceil(wordCount / 180));
      const res = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editingStory,
          readingTimeMinutes: editingStory.readingTimeMinutes || estMinutes,
        }),
      });
      if (res.ok) {
        const saved = (await res.json()) as Story;
        setEditingStory(saved);
        setStories((prev) => {
          const exists = prev.some((s) => s.id === saved.id);
          return exists
            ? prev.map((s) => (s.id === saved.id ? saved : s))
            : [saved, ...prev];
        });
        showToast("Story saved & synced to Reading Room.");
        startTransition(() => router.refresh());
      } else {
        showToast("Failed to save story. Title, slug & content are required.");
      }
    } finally {
      setSavingAction(false);
    }
  }

  async function handleDeleteStory(id: string) {
    if (!confirm("Delete this story?")) return;
    setSavingAction(true);
    try {
      const res = await fetch(`/api/stories?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setStories((prev) => {
          const next = prev.filter((s) => s.id !== id);
          setEditingStory(next[0] ?? null);
          return next;
        });
        showToast("Story deleted.");
        startTransition(() => router.refresh());
      }
    } finally {
      setSavingAction(false);
    }
  }

  // Upload image
  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        const uploaded = (await res.json()) as UploadedFile;
        setUploads((prev) => [uploaded, ...prev]);
        showToast("Image uploaded.");
      } else {
        const err = (await res.json()) as { error?: string };
        showToast(err.error || "Upload failed.");
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSaveSettings(nextSettings = settings) {
    setSavingAction(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextSettings),
      });
      if (res.ok) {
        const saved = (await res.json()) as SiteSettings;
        setSettings(saved);
        setGlobalSettings(saved);
        showToast("Website settings updated.");
        startTransition(() => router.refresh());
      } else {
        showToast("Failed to save settings.");
      }
    } finally {
      setSavingAction(false);
    }
  }

  async function handleSaveJourneyItem(item: JourneyMilestone) {
    setSavingAction(true);
    try {
      const res = await fetch("/api/journey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      if (res.ok) {
        const saved = (await res.json()) as JourneyMilestone;
        setJourney((prev) => {
          const exists = prev.some((j) => j.id === saved.id);
          return exists
            ? prev.map((j) => (j.id === saved.id ? saved : j))
            : [...prev, saved].sort((a, b) => a.sortOrder - b.sortOrder);
        });
        showToast("Journey milestone saved.");
        startTransition(() => router.refresh());
      }
    } finally {
      setSavingAction(false);
    }
  }

  async function handleSaveReviewItem(rev: ReaderReview) {
    setSavingAction(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rev),
      });
      if (res.ok) {
        const saved = (await res.json()) as ReaderReview;
        setReviews((prev) => {
          const exists = prev.some((r) => r.id === saved.id);
          return exists
            ? prev.map((r) => (r.id === saved.id ? saved : r))
            : [...prev, saved];
        });
        showToast("Reader review saved.");
        startTransition(() => router.refresh());
      }
    } finally {
      setSavingAction(false);
    }
  }

  async function handleEnquiryStatus(id: string, status: Enquiry["status"]) {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((enq) => (enq.id === id ? { ...enq, status } : enq))
      );
      showToast(`Enquiry marked as ${status}.`);
      startTransition(() => router.refresh());
    }
  }

  // LOGIN SCREEN
  if (!authenticated) {
    return (
      <div className="cinematic-vignette flex min-h-[78vh] items-center justify-center px-4 py-16 text-[#1F1B18]">
        <div className="literary-card w-full max-w-md rounded-3xl p-8 sm:p-10">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C2592B]/30 bg-[#FFF1E6] text-[#C2592B]">
              <Lock className="h-5 w-5" />
            </div>
            <p className="mt-4 text-[11px] font-semibold tracking-[0.26em] text-[#C2592B] uppercase">
              Private Author Portal
            </p>
            <h1 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18]">
              Author Dashboard
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#4E463F]">
              Sign in to manage books, publish stories in English & Hindi,
              upload cover artwork, and read visitor messages.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#2B4C7E] uppercase">
                Author Passphrase
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passphrase"
                className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
              />
            </div>

            {authError && (
              <p className="text-xs font-semibold text-[#9E3B52]">{authError}</p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="gold-shimmer-btn w-full rounded-full py-3 text-xs font-semibold tracking-[0.18em] uppercase disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Enter Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#151515] py-10 text-[#F1EBDD]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4C5A5]/20 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] tracking-[0.26em] text-[#D4C5A5] uppercase">
              Author Content Management
            </p>
            <h1 className="mt-1 font-literary text-3xl text-[#F1EBDD] sm:text-4xl">
              Anurag Verma · Studio Dashboard
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {toast && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-4 py-1.5 text-xs text-emerald-200">
                <Check className="h-3.5 w-3.5" />
                {toast}
              </span>
            )}
            <button
              type="button"
              onClick={launchVisualEditor}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-5 py-2 text-xs font-semibold tracking-wider text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit Live Website Visually</span>
              <ExternalLink className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/30 px-4 py-2 text-xs tracking-wider text-[#F1EBDD]/85 uppercase hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { id: "overview", label: "Overview", icon: BarChart3 },
              { id: "books", label: "Books & Links", icon: BookOpen },
              { id: "stories", label: "Reading Room", icon: Feather },
              { id: "media", label: "Images & Covers", icon: ImagePlus },
              {
                id: "settings",
                label: "Bio, Publisher & SEO",
                icon: Settings,
              },
              {
                id: "messages",
                label: `Messages (${analytics.unreadEnquiries})`,
                icon: Mail,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs tracking-wider uppercase transition ${
                  tab === item.id
                    ? "border-[#D4C5A5] bg-[#D4C5A5] font-semibold text-[#151515]"
                    : "border-[#D4C5A5]/20 bg-[#292725]/50 text-[#F1EBDD]/80 hover:border-[#D4C5A5]/50"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div className="mt-8 space-y-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { label: "Site Visits", value: analytics.visits },
                { label: "Story Reads", value: analytics.totalStoryViews },
                { label: "Books", value: analytics.bookCount },
                { label: "Stories", value: analytics.storyCount },
                {
                  label: "Subscribers",
                  value: analytics.subscriberCount,
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/45 p-6"
                >
                  <p className="text-[11px] tracking-[0.2em] text-[#D4C5A5] uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-literary text-4xl text-[#F1EBDD]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-7">
                <h2 className="font-literary text-2xl text-[#F1EBDD]">
                  Quick Author Actions
                </h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={launchVisualEditor}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#151515] uppercase"
                  >
                    <Pencil className="h-4 w-4" />
                    <span>Open Live Visual Editor</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTab("stories");
                      createBlankStory();
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-5 py-2.5 text-xs tracking-wider text-[#D4C5A5] uppercase"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Publish New Story</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("books")}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-5 py-2.5 text-xs tracking-wider text-[#D4C5A5] uppercase"
                  >
                    <span>Update Book Status & Links</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("media")}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C5A5]/40 px-5 py-2.5 text-xs tracking-wider text-[#F1EBDD] uppercase"
                  >
                    <span>Upload Portrait / Covers</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-7">
                <h2 className="font-literary text-2xl text-[#F1EBDD]">
                  Recent Reader Enquiries
                </h2>
                {enquiries.length === 0 ? (
                  <p className="mt-4 text-sm text-[#F1EBDD]/60">
                    No reader enquiries yet.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {enquiries.slice(0, 3).map((enq) => (
                      <div
                        key={enq.id}
                        className="rounded-xl border border-[#D4C5A5]/10 bg-[#151515]/70 p-3.5 text-xs"
                      >
                        <div className="flex justify-between">
                          <span className="font-semibold text-[#D4C5A5]">
                            {enq.name}
                          </span>
                          <span className="uppercase text-[#F1EBDD]/50">
                            {enq.status}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-1 text-[#F1EBDD]/80">
                          {enq.subject} — {enq.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BOOKS */}
        {tab === "books" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <button
                type="button"
                onClick={createBlankBook}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#D4C5A5]/45 bg-[#292725]/30 py-3 text-xs font-semibold tracking-wider text-[#D4C5A5] uppercase hover:bg-[#292725]/60"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Book</span>
              </button>

              {books.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => setEditingBook(book)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    editingBook?.id === book.id
                      ? "border-[#D4C5A5] bg-[#292725]"
                      : "border-[#D4C5A5]/15 bg-[#292725]/35 hover:border-[#D4C5A5]/40"
                  }`}
                >
                  <span className="text-[10px] tracking-[0.2em] text-[#D4C5A5] uppercase">
                    {book.status === "published" ? "Published" : "Coming Soon"}
                  </span>
                  <p className="mt-1 font-literary text-xl text-[#F1EBDD]">
                    {book.editions.en.title}
                  </p>
                  <p className="text-xs text-[#F1EBDD]/60">/{book.slug}</p>
                </button>
              ))}
            </div>

            {editingBook && (
              <form
                onSubmit={handleSaveBook}
                className="space-y-6 rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/35 p-6 sm:p-8 lg:col-span-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4C5A5]/15 pb-4">
                  <h2 className="font-literary text-2xl text-[#F1EBDD]">
                    Edit Book: {editingBook.editions.en.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    {editingBook.id && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBook(editingBook.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 px-3.5 py-2 text-xs text-rose-300 hover:bg-rose-950/40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={savingAction}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#D4C5A5] px-5 py-2 text-xs font-semibold tracking-wider text-[#151515] uppercase disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{savingAction ? "Saving..." : "Save Book"}</span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      required
                      value={editingBook.slug}
                      onChange={(e) =>
                        setEditingBook({ ...editingBook, slug: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Publication Status
                    </label>
                    <select
                      value={editingBook.status}
                      onChange={(e) =>
                        setEditingBook({
                          ...editingBook,
                          status: e.target.value as Book["status"],
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    >
                      <option value="published">Published</option>
                      <option value="coming_soon">Coming Soon</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Sort Order
                    </label>
                    <input
                      type="number"
                      value={editingBook.sortOrder}
                      onChange={(e) =>
                        setEditingBook({
                          ...editingBook,
                          sortOrder: Number(e.target.value) || 1,
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Publisher Name
                    </label>
                    <input
                      type="text"
                      value={editingBook.publisherName}
                      onChange={(e) =>
                        setEditingBook({
                          ...editingBook,
                          publisherName: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Genre (EN)
                    </label>
                    <input
                      type="text"
                      value={editingBook.genre.en}
                      onChange={(e) =>
                        setEditingBook({
                          ...editingBook,
                          genre: { ...editingBook.genre, en: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                {/* Edition Tabs */}
                <div className="inline-flex rounded-full border border-[#D4C5A5]/25 bg-[#151515] p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setBookEditionTab("en")}
                    className={`rounded-full px-4 py-1.5 ${
                      bookEditionTab === "en"
                        ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                        : "text-[#F1EBDD]/75"
                    }`}
                  >
                    English Edition
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookEditionTab("hi")}
                    className={`rounded-full px-4 py-1.5 ${
                      bookEditionTab === "hi"
                        ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                        : "text-[#F1EBDD]/75"
                    }`}
                  >
                    Hindi Edition (हिंदी)
                  </button>
                </div>

                {(() => {
                  const ed = editingBook.editions[bookEditionTab];
                  const updateEd = (patch: Partial<typeof ed>) =>
                    setEditingBook({
                      ...editingBook,
                      editions: {
                        ...editingBook.editions,
                        [bookEditionTab]: { ...ed, ...patch },
                      },
                    });
                  return (
                    <div className="space-y-4 rounded-xl border border-[#D4C5A5]/15 bg-[#151515]/60 p-5">
                      <label className="flex items-center gap-2 text-xs text-[#D4C5A5]">
                        <input
                          type="checkbox"
                          checked={ed.enabled}
                          onChange={(e) =>
                            updateEd({ enabled: e.target.checked })
                          }
                        />
                        <span>Enable this language edition</span>
                      </label>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                            Title
                          </label>
                          <input
                            type="text"
                            value={ed.title}
                            onChange={(e) =>
                              updateEd({ title: e.target.value })
                            }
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
                            onChange={(e) =>
                              updateEd({ subtitle: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-4">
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
                            Publication Date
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
                            onChange={(e) =>
                              updateEd({ pages: e.target.value })
                            }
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
                            onChange={(e) =>
                              updateEd({ format: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                          Book Description
                        </label>
                        <textarea
                          rows={4}
                          value={ed.description}
                          onChange={(e) =>
                            updateEd({ description: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                            Author&apos;s Note
                          </label>
                          <textarea
                            rows={3}
                            value={ed.authorNote}
                            onChange={(e) =>
                              updateEd({ authorNote: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                            Sample Excerpt (Book Preview)
                          </label>
                          <textarea
                            rows={3}
                            value={ed.sampleExcerpt}
                            onChange={(e) =>
                              updateEd({ sampleExcerpt: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                            Front Cover Image URL
                          </label>
                          <input
                            type="text"
                            value={ed.frontCoverUrl}
                            onChange={(e) =>
                              updateEd({ frontCoverUrl: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                            Back Cover Image URL
                          </label>
                          <input
                            type="text"
                            value={ed.backCoverUrl}
                            onChange={(e) =>
                              updateEd({ backCoverUrl: e.target.value })
                            }
                            placeholder="/uploads/back-cover.jpg"
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                            Amazon Link
                          </label>
                          <input
                            type="url"
                            value={ed.amazonUrl}
                            onChange={(e) =>
                              updateEd({ amazonUrl: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                            Flipkart Link
                          </label>
                          <input
                            type="url"
                            value={ed.flipkartUrl}
                            onChange={(e) =>
                              updateEd({ flipkartUrl: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                            Publisher Store Link
                          </label>
                          <input
                            type="url"
                            value={ed.publisherUrl}
                            onChange={(e) =>
                              updateEd({ publisherUrl: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </form>
            )}
          </div>
        )}

        {/* TAB 3: STORIES */}
        {tab === "stories" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <button
                type="button"
                onClick={createBlankStory}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#D4C5A5]/45 bg-[#292725]/30 py-3 text-xs font-semibold tracking-wider text-[#D4C5A5] uppercase hover:bg-[#292725]/60"
              >
                <Plus className="h-4 w-4" />
                <span>Write New Story / Poem</span>
              </button>

              {stories.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setEditingStory(st)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    editingStory?.id === st.id
                      ? "border-[#D4C5A5] bg-[#292725]"
                      : "border-[#D4C5A5]/15 bg-[#292725]/35 hover:border-[#D4C5A5]/40"
                  }`}
                >
                  <div className="flex justify-between text-[10px] tracking-wider text-[#D4C5A5] uppercase">
                    <span>{st.language === "hi" ? "हिंदी" : "English"}</span>
                    <span>{st.isPublished ? "Published" : "Draft"}</span>
                  </div>
                  <p className="mt-1 font-literary text-xl text-[#F1EBDD]">
                    {st.title}
                  </p>
                  <p className="text-xs text-[#F1EBDD]/55">
                    {st.views} reads · {st.publishedDate}
                  </p>
                </button>
              ))}
            </div>

            {editingStory && (
              <form
                onSubmit={handleSaveStory}
                className="space-y-5 rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/35 p-6 sm:p-8 lg:col-span-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4C5A5]/15 pb-4">
                  <h2 className="font-literary text-2xl text-[#F1EBDD]">
                    Story Editor
                  </h2>
                  <div className="flex items-center gap-2">
                    {editingStory.id && (
                      <button
                        type="button"
                        onClick={() => handleDeleteStory(editingStory.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 px-3.5 py-2 text-xs text-rose-300 hover:bg-rose-950/40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={savingAction}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#D4C5A5] px-5 py-2 text-xs font-semibold tracking-wider text-[#151515] uppercase disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{savingAction ? "Saving..." : "Save Story"}</span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Language
                    </label>
                    <select
                      value={editingStory.language}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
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
                      value={editingStory.category}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          category: e.target.value as StoryCategory,
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    >
                      {(
                        Object.keys(STORY_CATEGORIES) as StoryCategory[]
                      ).map((cat) => (
                        <option key={cat} value={cat}>
                          {STORY_CATEGORIES[cat].en}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Published Date
                    </label>
                    <input
                      type="date"
                      value={editingStory.publishedDate}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          publishedDate: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Title
                    </label>
                    <input
                      type="text"
                      required
                      value={editingStory.title}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          title: e.target.value,
                        })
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
                      value={editingStory.slug}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          slug: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Subtitle / Theme Line
                  </label>
                  <input
                    type="text"
                    value={editingStory.subtitle}
                    onChange={(e) =>
                      setEditingStory({
                        ...editingStory,
                        subtitle: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Short Excerpt (Shown on cards)
                  </label>
                  <textarea
                    rows={2}
                    value={editingStory.excerpt}
                    onChange={(e) =>
                      setEditingStory({
                        ...editingStory,
                        excerpt: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Full Story / Poem Body (Separate paragraphs with blank line)
                  </label>
                  <textarea
                    rows={12}
                    required
                    value={editingStory.content}
                    onChange={(e) =>
                      setEditingStory({
                        ...editingStory,
                        content: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-4 py-3 font-literary text-base leading-relaxed"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <label className="flex items-center gap-2 text-xs text-[#D4C5A5]">
                    <input
                      type="checkbox"
                      checked={editingStory.isPublished}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          isPublished: e.target.checked,
                        })
                      }
                    />
                    <span>Published in Reading Room</span>
                  </label>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#D4C5A5]">Reading time (min):</span>
                    <input
                      type="number"
                      min={1}
                      value={editingStory.readingTimeMinutes}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          readingTimeMinutes: Number(e.target.value) || 1,
                        })
                      }
                      className="w-16 rounded border border-[#D4C5A5]/20 bg-[#151515] px-2 py-1 text-sm"
                    />
                  </div>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 4: MEDIA & UPLOADS */}
        {tab === "media" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-dashed border-[#D4C5A5]/35 bg-[#292725]/35 p-8 text-center">
              <Upload className="mx-auto h-8 w-8 text-[#D4C5A5]" />
              <h2 className="mt-3 font-literary text-2xl text-[#F1EBDD]">
                Upload Author Portrait, Book Covers & Publisher Logo
              </h2>
              <p className="mt-1 text-xs text-[#F1EBDD]/70">
                JPG, PNG, WEBP, or AVIF up to 10MB. Uploaded files are saved in{" "}
                <code className="text-[#D4C5A5]">/uploads/</code>.
              </p>
              <label className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-3 text-xs font-semibold tracking-wider text-[#151515] uppercase hover:bg-[#e6d8ba]">
                <ImagePlus className="h-4 w-4" />
                <span>{uploading ? "Uploading..." : "Choose Image File"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {uploads.map((file) => (
                <div
                  key={file.url}
                  className="overflow-hidden rounded-xl border border-[#D4C5A5]/20 bg-[#292725]/45"
                >
                  <div className="aspect-[4/3] bg-[#151515]">
                    <img
                      src={file.url}
                      alt={file.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-2 p-3 text-xs">
                    <p className="truncate font-mono text-[11px] text-[#D4C5A5]">
                      {file.url}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(file.url);
                          showToast("Image URL copied!");
                        }}
                        className="rounded border border-[#D4C5A5]/30 px-2.5 py-1 text-[10px] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]"
                      >
                        Copy URL
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = { ...settings, authorPhotoUrl: file.url };
                          setSettings(next);
                          handleSaveSettings(next);
                        }}
                        className="rounded border border-[#D4C5A5]/30 px-2.5 py-1 text-[10px] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]"
                      >
                        Set Author Photo
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = {
                            ...settings,
                            publisherLogoUrl: file.url,
                          };
                          setSettings(next);
                          handleSaveSettings(next);
                        }}
                        className="rounded border border-[#D4C5A5]/30 px-2.5 py-1 text-[10px] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]"
                      >
                        Set Publisher Logo
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SETTINGS, BIO, JOURNEY & PUBLISHER */}
        {tab === "settings" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/35 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#D4C5A5]/15 pb-4">
                <h2 className="font-literary text-2xl text-[#F1EBDD]">
                  Website Identity, Bio & Publisher Settings
                </h2>
                <button
                  type="button"
                  disabled={savingAction}
                  onClick={() => handleSaveSettings()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4C5A5] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#151515] uppercase disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{savingAction ? "Saving..." : "Save All Settings"}</span>
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Author Name (EN / HI)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={settings.authorName.en}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          authorName: {
                            ...settings.authorName,
                            en: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={settings.authorName.hi}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          authorName: {
                            ...settings.authorName,
                            hi: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Hero Quote (EN / HI)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={settings.heroQuote.en}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          heroQuote: {
                            ...settings.heroQuote,
                            en: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={settings.heroQuote.hi}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          heroQuote: {
                            ...settings.heroQuote,
                            hi: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Hero Tagline (EN)
                  </label>
                  <input
                    type="text"
                    value={settings.heroTagline.en}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        heroTagline: {
                          ...settings.heroTagline,
                          en: e.target.value,
                        },
                      })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Hero Tagline (HI)
                  </label>
                  <input
                    type="text"
                    value={settings.heroTagline.hi}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        heroTagline: {
                          ...settings.heroTagline,
                          hi: e.target.value,
                        },
                      })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Author Photo URL
                  </label>
                  <input
                    type="text"
                    value={settings.authorPhotoUrl}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        authorPhotoUrl: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, contactEmail: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Short Bio (EN)
                  </label>
                  <textarea
                    rows={4}
                    value={settings.shortBio.en}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        shortBio: { ...settings.shortBio, en: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                    Short Bio (HI)
                  </label>
                  <textarea
                    rows={4}
                    value={settings.shortBio.hi}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        shortBio: { ...settings.shortBio, hi: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Publisher Settings */}
              <div className="border-t border-[#D4C5A5]/15 pt-5">
                <h3 className="font-literary text-xl text-[#D4C5A5]">
                  Publisher Details
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Publisher Name (EN)
                    </label>
                    <input
                      type="text"
                      value={settings.publisherName.en}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          publisherName: {
                            ...settings.publisherName,
                            en: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Publisher Website
                    </label>
                    <input
                      type="url"
                      value={settings.publisherWebsite}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          publisherWebsite: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={settings.instagramUrl}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          instagramUrl: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#D4C5A5] uppercase">
                      YouTube URL
                    </label>
                    <input
                      type="url"
                      value={settings.youtubeUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, youtubeUrl: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* SEO */}
              <div className="border-t border-[#D4C5A5]/15 pt-5">
                <h3 className="font-literary text-xl text-[#D4C5A5]">
                  Google SEO Metadata
                </h3>
                <div className="mt-4 grid gap-4">
                  <input
                    type="text"
                    value={settings.seoTitle}
                    onChange={(e) =>
                      setSettings({ ...settings, seoTitle: e.target.value })
                    }
                    placeholder="SEO Title"
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    value={settings.seoDescription}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        seoDescription: e.target.value,
                      })
                    }
                    placeholder="SEO Meta Description"
                    className="w-full rounded-lg border border-[#D4C5A5]/20 bg-[#151515] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Journey Quick Editor */}
            <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/35 p-6 sm:p-8">
              <h2 className="font-literary text-2xl text-[#F1EBDD]">
                Journey Milestones
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {journey.map((item, idx) => (
                  <div
                    key={item.id}
                    className="space-y-3 rounded-xl border border-[#D4C5A5]/15 bg-[#151515]/70 p-4"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={item.year}
                        onChange={(e) => {
                          const copy = [...journey];
                          copy[idx] = { ...item, year: e.target.value };
                          setJourney(copy);
                        }}
                        className="w-28 rounded border border-[#D4C5A5]/20 bg-[#151515] px-2 py-1 text-xs"
                      />
                      <input
                        type="text"
                        value={item.title.en}
                        onChange={(e) => {
                          const copy = [...journey];
                          copy[idx] = {
                            ...item,
                            title: { ...item.title, en: e.target.value },
                          };
                          setJourney(copy);
                        }}
                        className="flex-1 rounded border border-[#D4C5A5]/20 bg-[#151515] px-2 py-1 text-xs"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={item.description.en}
                      onChange={(e) => {
                        const copy = [...journey];
                        copy[idx] = {
                          ...item,
                          description: {
                            ...item.description,
                            en: e.target.value,
                          },
                        };
                        setJourney(copy);
                      }}
                      className="w-full rounded border border-[#D4C5A5]/20 bg-[#151515] px-2 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveJourneyItem(journey[idx])}
                      className="rounded-full border border-[#D4C5A5]/40 px-3 py-1 text-[10px] tracking-wider text-[#D4C5A5] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]"
                    >
                      Save Milestone
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Reader Reviews Quick Editor */}
            <div className="rounded-2xl border border-[#D4C5A5]/20 bg-[#292725]/35 p-6 sm:p-8">
              <h2 className="font-literary text-2xl text-[#F1EBDD]">
                Reader Reviews & Testimonials
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {reviews.map((rev, idx) => (
                  <div
                    key={rev.id}
                    className="space-y-2.5 rounded-xl border border-[#D4C5A5]/15 bg-[#151515]/70 p-4"
                  >
                    <input
                      type="text"
                      value={rev.readerName}
                      onChange={(e) => {
                        const copy = [...reviews];
                        copy[idx] = { ...rev, readerName: e.target.value };
                        setReviews(copy);
                      }}
                      className="w-full rounded border border-[#D4C5A5]/20 bg-[#151515] px-2 py-1 text-xs"
                    />
                    <textarea
                      rows={3}
                      value={rev.quote.en}
                      onChange={(e) => {
                        const copy = [...reviews];
                        copy[idx] = {
                          ...rev,
                          quote: { ...rev.quote, en: e.target.value },
                        };
                        setReviews(copy);
                      }}
                      className="w-full rounded border border-[#D4C5A5]/20 bg-[#151515] px-2 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveReviewItem(reviews[idx])}
                      className="rounded-full border border-[#D4C5A5]/40 px-3 py-1 text-[10px] tracking-wider text-[#D4C5A5] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]"
                    >
                      Save Review
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: MESSAGES & SUBSCRIBERS */}
        {tab === "messages" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="font-literary text-2xl text-[#F1EBDD]">
                Reader & Media Enquiries ({enquiries.length})
              </h2>
              {enquiries.length === 0 ? (
                <p className="rounded-xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-6 text-sm text-[#F1EBDD]/65">
                  No messages received yet.
                </p>
              ) : (
                enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-semibold text-[#D4C5A5]">
                          {enq.name}
                        </span>
                        <span className="ml-2 text-xs text-[#F1EBDD]/60">
                          {enq.email}
                        </span>
                      </div>
                      <span className="rounded-full border border-[#D4C5A5]/30 px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-[#D4C5A5]">
                        {enq.enquiryType} · {enq.status}
                      </span>
                    </div>
                    <p className="mt-2 font-medium text-[#F1EBDD]">
                      {enq.subject}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#F1EBDD]/80">
                      {enq.message}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => handleEnquiryStatus(enq.id, "read")}
                        className="rounded-full border border-[#D4C5A5]/30 px-3 py-1 text-[10px] uppercase hover:bg-[#D4C5A5] hover:text-[#151515]"
                      >
                        Mark Read
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEnquiryStatus(enq.id, "archived")}
                        className="rounded-full border border-[#F1EBDD]/20 px-3 py-1 text-[10px] uppercase hover:border-[#D4C5A5]"
                      >
                        Archive
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4 lg:col-span-5">
              <h2 className="inline-flex items-center gap-2 font-literary text-2xl text-[#F1EBDD]">
                <Users className="h-5 w-5 text-[#D4C5A5]" />
                <span>Newsletter Subscribers ({subscribers.length})</span>
              </h2>
              <div className="rounded-2xl border border-[#D4C5A5]/15 bg-[#292725]/35 p-5">
                {subscribers.length === 0 ? (
                  <p className="text-sm text-[#F1EBDD]/65">
                    No subscribers yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#D4C5A5]/10 text-xs">
                    {subscribers.map((sub) => (
                      <li
                        key={sub.id}
                        className="flex items-center justify-between gap-2 py-3"
                      >
                        <div>
                          <p className="font-medium text-[#F1EBDD]">
                            {sub.email}
                          </p>
                          {sub.name && (
                            <p className="text-[#F1EBDD]/60">{sub.name}</p>
                          )}
                          {sub.bookInterests && sub.bookInterests.length > 0 && (
                            <div className="mt-1 flex flex-wrap gap-1">
                              {sub.bookInterests.map((slug) => (
                                <span
                                  key={slug}
                                  className="rounded border border-[#D4C5A5]/30 px-1.5 py-0.5 text-[10px] text-[#D4C5A5]"
                                >
                                  Waitlist: {slug}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="rounded bg-[#151515] px-2 py-0.5 uppercase text-[#D4C5A5]">
                          {sub.preferredLanguage}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
