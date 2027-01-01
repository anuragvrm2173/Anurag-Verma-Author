"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Check,
  Download,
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
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { useAdminEdit } from "./AdminEditProvider";
import { SmartImage } from "./SmartImage";
import { uploadMediaFile } from "@/lib/clientUpload";
import type {
  BehindPagesCategory,
  BehindPagesUpdate,
  Book,
  BookDevelopmentStage,
  Enquiry,
  JourneyMilestone,
  MediaAppearance,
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
  kind?: "image" | "audio";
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
      coverAccent: "#C2592B",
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

  // Upload image or audio
  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadMediaFile(file);
      setUploads((prev) => [uploaded, ...prev]);
      showToast(
        uploaded.kind === "audio"
          ? "Audio reading uploaded."
          : "Image uploaded."
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Upload failed.");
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

  async function handleDeleteJourneyItem(id: string) {
    if (!confirm("Delete this journey milestone?")) return;
    setSavingAction(true);
    try {
      const res = await fetch(`/api/journey?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setJourney((prev) => prev.filter((j) => j.id !== id));
        showToast("Milestone deleted.");
        startTransition(() => router.refresh());
      }
    } finally {
      setSavingAction(false);
    }
  }

  function handleAddJourneyItem() {
    const nextOrder = journey.length + 1;
    const item: JourneyMilestone = {
      id: `journey-${Date.now().toString().slice(-6)}`,
      year: "2026",
      phase: { en: "New Chapter", hi: "नया अध्याय" },
      title: { en: "Untitled Milestone", hi: "नया पड़ाव" },
      description: {
        en: "Describe this literary or life milestone...",
        hi: "इस साहित्यिक या जीवन पड़ाव का विवरण लिखें...",
      },
      highlight: { en: "Key Moment", hi: "विशेष पल" },
      sortOrder: nextOrder,
    };
    setJourney((prev) => [...prev, item]);
  }

  async function handleDeleteReviewItem(id: string) {
    if (!confirm("Delete this reader review?")) return;
    setSavingAction(true);
    try {
      const res = await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setReviews((prev) => prev.filter((r) => r.id !== id));
        showToast("Review deleted.");
        startTransition(() => router.refresh());
      }
    } finally {
      setSavingAction(false);
    }
  }

  function handleAddReviewItem() {
    const defaultBook = books[0];
    const item: ReaderReview = {
      id: `rev-${Date.now().toString().slice(-6)}`,
      readerName: "New Reader",
      location: "India",
      bookSlug: defaultBook?.slug || "the-last-goodbye-i-never-got",
      bookTitle:
        defaultBook?.editions.en.title || "The Last Goodbye I Never Got",
      rating: 5,
      quote: {
        en: "Share what moved the reader in this book...",
        hi: "पाठक की प्रतिक्रिया यहाँ लिखें...",
      },
      featured: true,
    };
    setReviews((prev) => [...prev, item]);
  }

  function handleAddMediaItem() {
    const existing = settings.mediaAppearances ?? [];
    const nextItem: MediaAppearance = {
      id: `media-${Date.now().toString().slice(-6)}`,
      kind: "interview",
      date: new Date().toISOString().slice(0, 7),
      outlet: "Literary Feature",
      title: { en: "New Interview or Feature", hi: "नया साक्षात्कार या लेख" },
      description: {
        en: "Summary of the interview, reading session, or publication note.",
        hi: "साक्षात्कार, पाठ या प्रकाशन टिप्पणी का संक्षिप्त विवरण।",
      },
      url: "",
    };
    setSettings({ ...settings, mediaAppearances: [nextItem, ...existing] });
  }

  function handleDeleteMediaItem(id: string) {
    const existing = settings.mediaAppearances ?? [];
    setSettings({
      ...settings,
      mediaAppearances: existing.filter((m) => m.id !== id),
    });
  }

  function handleAddMissingStage() {
    const existing = settings.missingChaptersStages ?? [];
    const nextStage: BookDevelopmentStage = {
      id: `mc-stage-${Date.now().toString().slice(-5)}`,
      stage: { en: "New Stage", hi: "नया चरण" },
      detail: { en: "Stage details...", hi: "चरण का विवरण..." },
      status: "upcoming",
      sortOrder: existing.length + 1,
    };
    setSettings({
      ...settings,
      missingChaptersStages: [...existing, nextStage],
    });
  }

  function handleDeleteMissingStage(id: string) {
    const existing = settings.missingChaptersStages ?? [];
    setSettings({
      ...settings,
      missingChaptersStages: existing.filter((s) => s.id !== id),
    });
  }

  function handleAddBehindPagesUpdate(category: BehindPagesCategory = "behind_the_pages") {
    const existing = settings.lettersBetweenPages ?? [];
    const presets: Record<BehindPagesCategory, { en: string; hi: string }> = {
      announcement: { en: "Book Announcement", hi: "पुस्तक घोषणा" },
      writing_progress: { en: "Writing Progress", hi: "लेखन प्रगति" },
      about_book: { en: "About the Book", hi: "पुस्तक परिचय" },
      author_note: { en: "A Note from the Author", hi: "लेखक की ओर से नोट" },
      sneak_peek: { en: "Words from the Manuscript", hi: "पांडुलिपि की पहली झलक" },
      behind_the_pages: { en: "Behind the Pages", hi: "पन्नों के पीछे" },
      chapter_revisited: { en: "A Chapter Revisited", hi: "अध्याय पुनरीक्षण" },
      manuscript_words: { en: "Words from the Manuscript", hi: "पांडुलिपि के चुनिंदा शब्द" },
      story_behind_story: { en: "The Story Behind the Story", hi: "कहानी के पीछे की कहानी" },
      cover_reveal: { en: "Cover Reveal", hi: "आवरण की पहली झलक" },
      publishing_diary: { en: "Publishing Diary", hi: "प्रकाशन डायरी" },
    };
    const nextItem: BehindPagesUpdate = {
      id: `bp-${Date.now().toString().slice(-6)}`,
      category,
      date: new Date().toISOString().slice(0, 10),
      title: presets[category] || { en: "Behind the Pages", hi: "पन्नों के पीछे" },
      body: {
        en: "Share what you worked on today, why a chapter was revised, or a reflection from the manuscript...",
        hi: "आज पांडुलिपि के किस हिस्से पर काम हुआ, या इस अध्याय के पीछे क्या भावना है...",
      },
      excerptQuote: { en: "", hi: "" },
    };
    setSettings({
      ...settings,
      lettersBetweenPages: [nextItem, ...existing],
    });
  }

  function handleDeleteBehindPagesUpdate(id: string) {
    const existing = settings.lettersBetweenPages ?? [];
    setSettings({
      ...settings,
      lettersBetweenPages: existing.filter((u) => u.id !== id),
    });
  }

  function handleDownloadBackup() {
    const link = document.createElement("a");
    link.href = "/api/backup?download=1";
    link.download = `anurag-verma-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast("Downloading full database backup JSON...");
  }

  async function handleRestoreBackup(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSavingAction(true);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = await fetch("/api/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      if (res.ok) {
        showToast("Backup restored cleanly. Refreshing workspace...");
        window.location.reload();
      } else {
        const err = (await res.json()) as { error?: string };
        showToast(err.error || "Invalid backup file.");
      }
    } catch {
      showToast("Unable to parse JSON backup file.");
    } finally {
      setSavingAction(false);
      e.target.value = "";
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

  const sunInput =
    "w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none";

  return (
    <div className="cinematic-vignette min-h-screen py-10 text-[#1F1B18]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#DFD1BE] pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C2592B] uppercase">
              Author Content Management
            </p>
            <h1 className="mt-1 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
              Anurag Verma · Studio Dashboard
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {toast && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2E6F5E]/35 bg-[#EAF6F1] px-4 py-1.5 text-xs font-medium text-[#2E6F5E]">
                <Check className="h-3.5 w-3.5" />
                {toast}
              </span>
            )}
            <button
              type="button"
              onClick={launchVisualEditor}
              className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit Live Website Visually</span>
              <ExternalLink className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full border border-[#DFD1BE] bg-white px-4 py-2 text-xs font-medium tracking-wider text-[#4E463F] uppercase transition hover:border-[#9E3B52] hover:bg-[#FCEEF2] hover:text-[#9E3B52]"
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
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition ${
                  tab === item.id
                    ? "border-[#C2592B] bg-[#C2592B] font-semibold text-white shadow-sm"
                    : "border-[#DFD1BE] bg-white text-[#4E463F] hover:border-[#C2592B]/50 hover:text-[#C2592B]"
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
                { label: "Site Visits", value: analytics.visits, tone: "text-[#C2592B]" },
                { label: "Story Reads", value: analytics.totalStoryViews, tone: "text-[#2B4C7E]" },
                { label: "Books", value: analytics.bookCount, tone: "text-[#2E6F5E]" },
                { label: "Stories", value: analytics.storyCount, tone: "text-[#9E3B52]" },
                {
                  label: "Subscribers",
                  value: analytics.subscriberCount,
                  tone: "text-[#B8862D]",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#DFD1BE] bg-white p-6 shadow-xs"
                >
                  <p className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${stat.tone}`}>
                    {stat.label}
                  </p>
                  <p className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#DFD1BE] bg-white p-7 shadow-xs">
                <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                  Quick Author Actions
                </h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={launchVisualEditor}
                    className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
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
                    className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Publish New Story</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("books")}
                    className="inline-flex items-center gap-2 rounded-full border border-[#2E6F5E]/30 bg-[#EAF6F1] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
                  >
                    <span>Update Book Status & Links</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("media")}
                    className="inline-flex items-center gap-2 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#9E3B52] uppercase transition hover:bg-[#9E3B52] hover:text-white"
                  >
                    <span>Upload Portrait / Covers</span>
                  </button>
                </div>

                {/* Database Backup & Restore */}
                <div className="mt-7 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#2E6F5E] uppercase">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Website Backup & Data Safety</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E463F]">
                    Download a full JSON archive of your books, stories, journey
                    milestones, reviews, settings, enquiries, and subscribers, or
                    restore from a saved backup.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadBackup}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#2E6F5E]/35 bg-white px-4 py-2 text-[11px] font-semibold tracking-wider text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Export Backup JSON</span>
                    </button>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C2592B]/35 bg-white px-4 py-2 text-[11px] font-semibold tracking-wider text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Import Backup JSON</span>
                      <input
                        type="file"
                        accept="application/json,.json"
                        onChange={handleRestoreBackup}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#DFD1BE] bg-white p-7 shadow-xs">
                <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                  Recent Reader Enquiries
                </h2>
                {enquiries.length === 0 ? (
                  <p className="mt-4 text-sm text-[#7A6F64]">
                    No reader enquiries yet.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {enquiries.slice(0, 4).map((enq) => (
                      <div
                        key={enq.id}
                        className="rounded-xl border border-[#E5DACB] bg-[#FBF7F0] p-3.5 text-xs"
                      >
                        <div className="flex justify-between">
                          <span className="font-semibold text-[#C2592B]">
                            {enq.name}
                          </span>
                          <span className="font-medium text-[#7A6F64] uppercase">
                            {enq.status}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-1 text-[#4E463F]">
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
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#C2592B]/45 bg-[#FFF1E6]/70 py-3 text-xs font-semibold tracking-wider text-[#C2592B] uppercase transition hover:bg-[#FFF1E6]"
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
                      ? "border-[#C2592B] bg-white shadow-sm"
                      : "border-[#DFD1BE] bg-white/75 hover:border-[#C2592B]/50"
                  }`}
                >
                  <span
                    className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
                      book.status === "published"
                        ? "text-[#2E6F5E]"
                        : "text-[#B8862D]"
                    }`}
                  >
                    {book.status === "published" ? "Published" : "Coming Soon"}
                  </span>
                  <p className="mt-1 font-literary text-xl font-semibold text-[#1F1B18]">
                    {book.editions.en.title}
                  </p>
                  <p className="text-xs text-[#7A6F64]">/{book.slug}</p>
                </button>
              ))}
            </div>

            {editingBook && (
              <form
                onSubmit={handleSaveBook}
                className="space-y-6 rounded-2xl border border-[#DFD1BE] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DACB] pb-4">
                  <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                    Edit Book: {editingBook.editions.en.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    {editingBook.id && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBook(editingBook.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-3.5 py-2 text-xs font-medium text-[#9E3B52] transition hover:bg-[#9E3B52] hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={savingAction}
                      className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{savingAction ? "Saving..." : "Save Book"}</span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      required
                      value={editingBook.slug}
                      onChange={(e) =>
                        setEditingBook({ ...editingBook, slug: e.target.value })
                      }
                      className={sunInput}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                      className={sunInput}
                    >
                      <option value="published">Published</option>
                      <option value="coming_soon">Coming Soon</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                </div>

                {/* Edition Tabs */}
                <div className="inline-flex rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setBookEditionTab("en")}
                    className={`rounded-full px-4 py-1.5 transition ${
                      bookEditionTab === "en"
                        ? "bg-white font-semibold text-[#1F1B18] shadow-xs"
                        : "text-[#4E463F]"
                    }`}
                  >
                    English Edition
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookEditionTab("hi")}
                    className={`rounded-full px-4 py-1.5 transition ${
                      bookEditionTab === "hi"
                        ? "bg-white font-semibold text-[#1F1B18] shadow-xs"
                        : "text-[#4E463F]"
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
                    <div className="space-y-4 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0]/75 p-5">
                      <label className="flex items-center gap-2 text-xs font-semibold text-[#C2592B]">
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
                          <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
                            Title
                          </label>
                          <input
                            type="text"
                            value={ed.title}
                            onChange={(e) =>
                              updateEd({ title: e.target.value })
                            }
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
                            onChange={(e) =>
                              updateEd({ subtitle: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-5">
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
                            Publication Date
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
                            onChange={(e) =>
                              updateEd({ pages: e.target.value })
                            }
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
                            onChange={(e) =>
                              updateEd({ format: e.target.value })
                            }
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
                          Book Description
                        </label>
                        <textarea
                          rows={4}
                          value={ed.description}
                          onChange={(e) =>
                            updateEd({ description: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                            Author&apos;s Note
                          </label>
                          <textarea
                            rows={3}
                            value={ed.authorNote}
                            onChange={(e) =>
                              updateEd({ authorNote: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                            Sample Excerpt (Book Preview)
                          </label>
                          <textarea
                            rows={3}
                            value={ed.sampleExcerpt}
                            onChange={(e) =>
                              updateEd({ sampleExcerpt: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-[#9E3B52] uppercase">
                            Front Cover Image URL
                          </label>
                          <input
                            type="text"
                            value={ed.frontCoverUrl}
                            onChange={(e) =>
                              updateEd({ frontCoverUrl: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-[#9E3B52] uppercase">
                            Back Cover Image URL
                          </label>
                          <input
                            type="text"
                            value={ed.backCoverUrl}
                            onChange={(e) =>
                              updateEd({ backCoverUrl: e.target.value })
                            }
                            placeholder="/uploads/back-cover.jpg"
                            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                            Amazon Link
                          </label>
                          <input
                            type="url"
                            value={ed.amazonUrl}
                            onChange={(e) =>
                              updateEd({ amazonUrl: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                            Flipkart Link
                          </label>
                          <input
                            type="url"
                            value={ed.flipkartUrl}
                            onChange={(e) =>
                              updateEd({ flipkartUrl: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                            Publisher Store Link
                          </label>
                          <input
                            type="url"
                            value={ed.publisherUrl}
                            onChange={(e) =>
                              updateEd({ publisherUrl: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#DFD1BE] bg-white px-3 py-2 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:outline-none"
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
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#C2592B]/45 bg-[#FFF1E6]/70 py-3 text-xs font-semibold tracking-wider text-[#C2592B] uppercase transition hover:bg-[#FFF1E6]"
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
                      ? "border-[#C2592B] bg-white shadow-sm"
                      : "border-[#DFD1BE] bg-white/75 hover:border-[#C2592B]/50"
                  }`}
                >
                  <div className="flex justify-between text-[10px] font-semibold tracking-wider text-[#2B4C7E] uppercase">
                    <span>{st.language === "hi" ? "हिंदी" : "English"}</span>
                    <span className={st.isPublished ? "text-[#2E6F5E]" : "text-[#B8862D]"}>
                      {st.isPublished ? "Published" : "Draft"}
                    </span>
                  </div>
                  <p className="mt-1 font-literary text-xl font-semibold text-[#1F1B18]">
                    {st.title}
                  </p>
                  <p className="text-xs text-[#7A6F64]">
                    {st.views} reads · {st.publishedDate}
                  </p>
                </button>
              ))}
            </div>

            {editingStory && (
              <form
                onSubmit={handleSaveStory}
                className="space-y-5 rounded-2xl border border-[#DFD1BE] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DACB] pb-4">
                  <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                    Story Editor
                  </h2>
                  <div className="flex items-center gap-2">
                    {editingStory.id && (
                      <button
                        type="button"
                        onClick={() => handleDeleteStory(editingStory.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-3.5 py-2 text-xs font-medium text-[#9E3B52] transition hover:bg-[#9E3B52] hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={savingAction}
                      className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{savingAction ? "Saving..." : "Save Story"}</span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                      className={sunInput}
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
                      value={editingStory.category}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          category: e.target.value as StoryCategory,
                        })
                      }
                      className={sunInput}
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
                    <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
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
                    className={sunInput}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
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
                    className={sunInput}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2E6F5E] uppercase">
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
                    className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 font-literary text-base leading-relaxed text-[#1F1B18] focus:border-[#2E6F5E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                    Audio Narration URL (Optional MP3/M4A)
                  </label>
                  <input
                    type="text"
                    value={editingStory.audioUrl || ""}
                    placeholder="/uploads/story-reading.mp3"
                    onChange={(e) =>
                      setEditingStory({
                        ...editingStory,
                        audioUrl: e.target.value,
                      })
                    }
                    className={sunInput}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#C2592B]">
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
                    <span className="font-semibold text-[#4E463F]">Reading time (min):</span>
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
                      className="w-16 rounded-lg border border-[#DFD1BE] bg-[#FBF7F0] px-2 py-1 text-sm text-[#1F1B18]"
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
            <div className="rounded-3xl border border-dashed border-[#C2592B]/40 bg-[#FFF6EB] p-8 text-center">
              <Upload className="mx-auto h-8 w-8 text-[#C2592B]" />
              <h2 className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18]">
                Upload Author Portrait, Book Covers & Publisher Logo
              </h2>
              <p className="mt-1 text-xs text-[#4E463F]">
                JPG, PNG, WEBP, or AVIF images, or MP3/M4A/WAV audio readings.
              </p>
              <label className="gold-shimmer-btn mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wider uppercase">
                <ImagePlus className="h-4 w-4" />
                <span>
                  {uploading ? "Uploading..." : "Choose Image or Audio File"}
                </span>
                <input
                  type="file"
                  accept="image/*,audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {uploads.map((file) => {
                const isAudio =
                  file.kind === "audio" ||
                  /\.(mp3|wav|m4a|ogg|aac)(\?|$)/i.test(file.url);
                return (
                  <div
                    key={file.url}
                    className="overflow-hidden rounded-2xl border border-[#DFD1BE] bg-white shadow-xs"
                  >
                    <div className="relative flex aspect-[4/3] items-center justify-center bg-[#F4ECE0]">
                      {isAudio ? (
                        <div className="w-full px-3 text-center">
                          <p className="mb-2 text-[10px] font-semibold tracking-widest text-[#C2592B] uppercase">
                            Audio Reading
                          </p>
                          <audio
                            controls
                            preload="none"
                            src={file.url}
                            className="w-full"
                          />
                        </div>
                      ) : (
                        <SmartImage
                          src={file.url}
                          alt={file.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="space-y-2 p-3 text-xs">
                      <p className="truncate font-mono text-[11px] text-[#2B4C7E]">
                        {file.url}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(file.url);
                            showToast("Media URL copied!");
                          }}
                          className="rounded-md border border-[#DFD1BE] bg-[#FBF7F0] px-2.5 py-1 text-[10px] font-medium text-[#4E463F] uppercase hover:border-[#C2592B] hover:text-[#C2592B]"
                        >
                          Copy URL
                        </button>
                        {!isAudio && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const next = {
                                  ...settings,
                                  authorPhotoUrl: file.url,
                                };
                                setSettings(next);
                                handleSaveSettings(next);
                              }}
                              className="rounded-md border border-[#C2592B]/30 bg-[#FFF1E6] px-2.5 py-1 text-[10px] font-medium text-[#C2592B] uppercase hover:bg-[#C2592B] hover:text-white"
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
                              className="rounded-md border border-[#2B4C7E]/30 bg-[#EEF4FC] px-2.5 py-1 text-[10px] font-medium text-[#2B4C7E] uppercase hover:bg-[#2B4C7E] hover:text-white"
                            >
                              Set Publisher Logo
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: SETTINGS, BIO, JOURNEY & PUBLISHER */}
        {tab === "settings" && (
          <div className="mt-8 space-y-8">
            <div className="space-y-6 rounded-2xl border border-[#DFD1BE] bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DACB] pb-4">
                <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                  Website Identity, Bio & Publisher Settings
                </h2>
                <button
                  type="button"
                  disabled={savingAction}
                  onClick={() => handleSaveSettings()}
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{savingAction ? "Saving..." : "Save All Settings"}</span>
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                      className={sunInput}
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
                      className={sunInput}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#2B4C7E] uppercase">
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
                      className={sunInput}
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
                      className={sunInput}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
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
                    className={sunInput}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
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
                    className={sunInput}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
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
                    className={sunInput}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, contactEmail: e.target.value })
                    }
                    className={sunInput}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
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
                    className={sunInput}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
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
                    className={sunInput}
                  />
                </div>
              </div>

              {/* Publisher Settings */}
              <div className="border-t border-[#E5DACB] pt-5">
                <h3 className="font-literary text-xl font-semibold text-[#2B4C7E]">
                  Publisher & Social Details
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#4E463F] uppercase">
                      Goodreads URL
                    </label>
                    <input
                      type="url"
                      value={settings.goodreadsUrl}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          goodreadsUrl: e.target.value,
                        })
                      }
                      className={sunInput}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#9E3B52] uppercase">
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
                      className={sunInput}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#C2592B] uppercase">
                      YouTube URL
                    </label>
                    <input
                      type="url"
                      value={settings.youtubeUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, youtubeUrl: e.target.value })
                      }
                      className={sunInput}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#1F1B18] uppercase">
                      X / Twitter URL
                    </label>
                    <input
                      type="url"
                      value={settings.xUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, xUrl: e.target.value })
                      }
                      className={sunInput}
                    />
                  </div>
                </div>
              </div>

              {/* Media & Appearances Manager */}
              <div className="border-t border-[#E5DACB] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-literary text-xl font-semibold text-[#9E3B52]">
                      Media, Releases & Appearances
                    </h3>
                    <p className="text-xs text-[#7A6F64]">
                      Shown on the About the Author page under Media &amp; Press. Save All Settings after editing.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddMediaItem}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] px-4 py-1.5 text-[11px] font-semibold text-[#9E3B52] uppercase transition hover:bg-[#9E3B52] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Appearance</span>
                  </button>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {(settings.mediaAppearances ?? []).map((item, mIdx) => (
                    <div
                      key={item.id}
                      className="space-y-2.5 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex gap-2">
                          <select
                            value={item.kind}
                            onChange={(e) => {
                              const copy = [...(settings.mediaAppearances ?? [])];
                              copy[mIdx] = {
                                ...item,
                                kind: e.target.value as MediaAppearance["kind"],
                              };
                              setSettings({ ...settings, mediaAppearances: copy });
                            }}
                            className="rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1 text-xs text-[#1F1B18]"
                          >
                            <option value="release">Release</option>
                            <option value="interview">Interview</option>
                            <option value="podcast">Podcast</option>
                            <option value="press">Press</option>
                            <option value="event">Event</option>
                          </select>
                          <input
                            type="text"
                            value={item.date}
                            placeholder="2026"
                            onChange={(e) => {
                              const copy = [...(settings.mediaAppearances ?? [])];
                              copy[mIdx] = { ...item, date: e.target.value };
                              setSettings({ ...settings, mediaAppearances: copy });
                            }}
                            className="w-24 rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1 text-xs text-[#1F1B18]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteMediaItem(item.id)}
                          aria-label="Remove media item"
                          className="rounded-full p-1.5 text-[#9E3B52] hover:bg-[#FCEEF2]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={item.outlet}
                        placeholder="Publication / Platform"
                        onChange={(e) => {
                          const copy = [...(settings.mediaAppearances ?? [])];
                          copy[mIdx] = { ...item, outlet: e.target.value };
                          setSettings({ ...settings, mediaAppearances: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                      <input
                        type="text"
                        value={item.title.en}
                        placeholder="Title (EN)"
                        onChange={(e) => {
                          const copy = [...(settings.mediaAppearances ?? [])];
                          copy[mIdx] = {
                            ...item,
                            title: { ...item.title, en: e.target.value },
                          };
                          setSettings({ ...settings, mediaAppearances: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                      <textarea
                        rows={2}
                        value={item.description.en}
                        placeholder="Description (EN)"
                        onChange={(e) => {
                          const copy = [...(settings.mediaAppearances ?? [])];
                          copy[mIdx] = {
                            ...item,
                            description: { ...item.description, en: e.target.value },
                          };
                          setSettings({ ...settings, mediaAppearances: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                      <input
                        type="url"
                        value={item.url}
                        placeholder="https://..."
                        onChange={(e) => {
                          const copy = [...(settings.mediaAppearances ?? [])];
                          copy[mIdx] = { ...item, url: e.target.value };
                          setSettings({ ...settings, mediaAppearances: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* The Missing Chapters — Progress Tracker & Letters Between the Pages */}
              <div className="border-t border-[#E5DACB] pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-literary text-xl font-semibold text-[#C2592B]">
                      The Missing Chapters — Book Development Tracker
                    </h3>
                    <p className="text-xs text-[#7A6F64]">
                      Update stages only when completed, then click Save All Settings.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddMissingStage}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C2592B]/30 bg-[#FFF1E6] px-4 py-1.5 text-[11px] font-semibold text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Stage</span>
                  </button>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {(settings.missingChaptersStages ?? []).map((st, sIdx) => (
                    <div
                      key={st.id}
                      className="space-y-2 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <select
                          value={st.status}
                          onChange={(e) => {
                            const copy = [...(settings.missingChaptersStages ?? [])];
                            copy[sIdx] = {
                              ...st,
                              status: e.target.value as BookDevelopmentStage["status"],
                            };
                            setSettings({ ...settings, missingChaptersStages: copy });
                          }}
                          className="rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1 text-xs font-medium text-[#1F1B18]"
                        >
                          <option value="completed">Completed</option>
                          <option value="in_progress">In Progress</option>
                          <option value="upcoming">Upcoming</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteMissingStage(st.id)}
                          aria-label="Remove stage"
                          className="rounded-full p-1 text-[#9E3B52] hover:bg-[#FCEEF2]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={st.stage.en}
                        placeholder="Stage (EN)"
                        onChange={(e) => {
                          const copy = [...(settings.missingChaptersStages ?? [])];
                          copy[sIdx] = { ...st, stage: { ...st.stage, en: e.target.value } };
                          setSettings({ ...settings, missingChaptersStages: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                      <input
                        type="text"
                        value={st.stage.hi}
                        placeholder="Stage (HI)"
                        onChange={(e) => {
                          const copy = [...(settings.missingChaptersStages ?? [])];
                          copy[sIdx] = { ...st, stage: { ...st.stage, hi: e.target.value } };
                          setSettings({ ...settings, missingChaptersStages: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                      <input
                        type="text"
                        value={st.detail.en}
                        placeholder="Detail (EN)"
                        onChange={(e) => {
                          const copy = [...(settings.missingChaptersStages ?? [])];
                          copy[sIdx] = { ...st, detail: { ...st.detail, en: e.target.value } };
                          setSettings({ ...settings, missingChaptersStages: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E5DACB] pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-literary text-xl font-semibold text-[#2B4C7E]">
                      Letters Between the Pages — Regular Book Updates
                    </h3>
                    <p className="text-xs text-[#7A6F64]">
                      Publish short behind-the-pages notes, revised chapter reflections, or sneak peeks.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddBehindPagesUpdate("behind_the_pages")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-4 py-1.5 text-[11px] font-semibold text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>New Update / Note</span>
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {(settings.lettersBetweenPages ?? []).map((upd, uIdx) => (
                    <div
                      key={upd.id}
                      className="space-y-2.5 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-2">
                          <select
                            value={upd.category}
                            onChange={(e) => {
                              const copy = [...(settings.lettersBetweenPages ?? [])];
                              copy[uIdx] = {
                                ...upd,
                                category: e.target.value as BehindPagesCategory,
                              };
                              setSettings({ ...settings, lettersBetweenPages: copy });
                            }}
                            className="rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1 text-xs text-[#1F1B18]"
                          >
                            <option value="behind_the_pages">Behind the Pages</option>
                            <option value="chapter_revisited">A Chapter Revisited</option>
                            <option value="manuscript_words">Words from Manuscript</option>
                            <option value="story_behind_story">Story Behind Story</option>
                            <option value="cover_reveal">Cover Reveal</option>
                            <option value="publishing_diary">Publishing Diary</option>
                            <option value="announcement">Book Announcement</option>
                            <option value="writing_progress">Writing Progress</option>
                            <option value="about_book">About the Book</option>
                            <option value="author_note">Author Note</option>
                            <option value="sneak_peek">First Sneak Peek</option>
                          </select>
                          <input
                            type="text"
                            value={upd.date}
                            placeholder="Update label / date"
                            onChange={(e) => {
                              const copy = [...(settings.lettersBetweenPages ?? [])];
                              copy[uIdx] = { ...upd, date: e.target.value };
                              setSettings({ ...settings, lettersBetweenPages: copy });
                            }}
                            className="w-28 rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1 text-xs text-[#1F1B18]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteBehindPagesUpdate(upd.id)}
                          aria-label="Remove update"
                          className="rounded-full p-1 text-[#9E3B52] hover:bg-[#FCEEF2]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={upd.title.en}
                        placeholder="Title (EN)"
                        onChange={(e) => {
                          const copy = [...(settings.lettersBetweenPages ?? [])];
                          copy[uIdx] = { ...upd, title: { ...upd.title, en: e.target.value } };
                          setSettings({ ...settings, lettersBetweenPages: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs font-medium text-[#1F1B18]"
                      />
                      <input
                        type="text"
                        value={upd.title.hi}
                        placeholder="Title (HI)"
                        onChange={(e) => {
                          const copy = [...(settings.lettersBetweenPages ?? [])];
                          copy[uIdx] = { ...upd, title: { ...upd.title, hi: e.target.value } };
                          setSettings({ ...settings, lettersBetweenPages: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                      <textarea
                        rows={3}
                        value={upd.body.en}
                        placeholder="Update Body (EN)"
                        onChange={(e) => {
                          const copy = [...(settings.lettersBetweenPages ?? [])];
                          copy[uIdx] = { ...upd, body: { ...upd.body, en: e.target.value } };
                          setSettings({ ...settings, lettersBetweenPages: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                      <textarea
                        rows={3}
                        value={upd.body.hi}
                        placeholder="Update Body (HI)"
                        onChange={(e) => {
                          const copy = [...(settings.lettersBetweenPages ?? [])];
                          copy[uIdx] = { ...upd, body: { ...upd.body, hi: e.target.value } };
                          setSettings({ ...settings, lettersBetweenPages: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                      <input
                        type="text"
                        value={upd.excerptQuote?.en || ""}
                        placeholder="Optional Quote Highlight (EN)"
                        onChange={(e) => {
                          const copy = [...(settings.lettersBetweenPages ?? [])];
                          copy[uIdx] = {
                            ...upd,
                            excerptQuote: {
                              en: e.target.value,
                              hi: upd.excerptQuote?.hi || "",
                            },
                          };
                          setSettings({ ...settings, lettersBetweenPages: copy });
                        }}
                        className="w-full rounded-lg border border-[#DFD1BE] bg-white px-3 py-1.5 text-xs text-[#1F1B18]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* SEO */}
              <div className="border-t border-[#E5DACB] pt-5">
                <h3 className="font-literary text-xl font-semibold text-[#2E6F5E]">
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
                    className={sunInput}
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
                    className={sunInput}
                  />
                </div>
              </div>
            </div>

            {/* Journey Quick Editor */}
            <div className="rounded-2xl border border-[#DFD1BE] bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                  Journey Milestones
                </h2>
                <button
                  type="button"
                  onClick={handleAddJourneyItem}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C2592B]/35 bg-[#FFF1E6] px-4 py-1.5 text-[11px] font-semibold text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Milestone</span>
                </button>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {journey.map((item, idx) => (
                  <div
                    key={item.id}
                    className="space-y-3 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0] p-4"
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
                        className="w-28 rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1.5 text-xs text-[#1F1B18]"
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
                        className="flex-1 rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1.5 text-xs text-[#1F1B18]"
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
                      className="w-full rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1.5 text-xs text-[#1F1B18]"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveJourneyItem(journey[idx])}
                        className="rounded-full border border-[#C2592B]/40 bg-white px-3.5 py-1 text-[10px] font-semibold tracking-wider text-[#C2592B] uppercase transition hover:bg-[#C2592B] hover:text-white"
                      >
                        Save Milestone
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteJourneyItem(item.id)}
                        className="rounded-full border border-[#9E3B52]/30 bg-white px-3 py-1 text-[10px] font-semibold tracking-wider text-[#9E3B52] uppercase transition hover:bg-[#9E3B52] hover:text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reader Reviews Quick Editor */}
            <div className="rounded-2xl border border-[#DFD1BE] bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                  Reader Reviews & Testimonials
                </h2>
                <button
                  type="button"
                  onClick={handleAddReviewItem}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#2E6F5E]/35 bg-[#EAF6F1] px-4 py-1.5 text-[11px] font-semibold text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Review</span>
                </button>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {reviews.map((rev, idx) => (
                  <div
                    key={rev.id}
                    className="space-y-2.5 rounded-2xl border border-[#E5DACB] bg-[#FBF7F0] p-4"
                  >
                    <input
                      type="text"
                      value={rev.readerName}
                      onChange={(e) => {
                        const copy = [...reviews];
                        copy[idx] = { ...rev, readerName: e.target.value };
                        setReviews(copy);
                      }}
                      className="w-full rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1.5 text-xs text-[#1F1B18]"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={rev.location}
                        placeholder="City"
                        onChange={(e) => {
                          const copy = [...reviews];
                          copy[idx] = { ...rev, location: e.target.value };
                          setReviews(copy);
                        }}
                        className="flex-1 rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1 text-xs text-[#1F1B18]"
                      />
                      <select
                        value={rev.rating}
                        onChange={(e) => {
                          const copy = [...reviews];
                          copy[idx] = { ...rev, rating: Number(e.target.value) };
                          setReviews(copy);
                        }}
                        className="rounded-lg border border-[#DFD1BE] bg-white px-2 py-1 text-xs text-[#1F1B18]"
                      >
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>
                            {n} ★
                          </option>
                        ))}
                      </select>
                    </div>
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
                      className="w-full rounded-lg border border-[#DFD1BE] bg-white px-2.5 py-1.5 text-xs text-[#1F1B18]"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveReviewItem(reviews[idx])}
                        className="rounded-full border border-[#2E6F5E]/40 bg-white px-3.5 py-1 text-[10px] font-semibold tracking-wider text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
                      >
                        Save Review
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteReviewItem(rev.id)}
                        className="rounded-full border border-[#9E3B52]/30 bg-white px-3 py-1 text-[10px] font-semibold tracking-wider text-[#9E3B52] uppercase transition hover:bg-[#9E3B52] hover:text-white"
                      >
                        Delete
                      </button>
                    </div>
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
              <h2 className="font-literary text-2xl font-semibold text-[#1F1B18]">
                Reader & Media Enquiries ({enquiries.length})
              </h2>
              {enquiries.length === 0 ? (
                <p className="rounded-2xl border border-[#DFD1BE] bg-white p-6 text-sm text-[#7A6F64]">
                  No messages received yet.
                </p>
              ) : (
                enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-2xl border border-[#DFD1BE] bg-white p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-semibold text-[#C2592B]">
                          {enq.name}
                        </span>
                        <span className="ml-2 text-xs text-[#7A6F64]">
                          {enq.email}
                        </span>
                      </div>
                      <span className="rounded-full border border-[#2B4C7E]/25 bg-[#EEF4FC] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#2B4C7E] uppercase">
                        {enq.enquiryType} · {enq.status}
                      </span>
                    </div>
                    <p className="mt-2 font-medium text-[#1F1B18]">
                      {enq.subject}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E463F]">
                      {enq.message}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => handleEnquiryStatus(enq.id, "read")}
                        className="rounded-full border border-[#2E6F5E]/35 bg-[#EAF6F1] px-3 py-1 text-[10px] font-semibold text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
                      >
                        Mark Read
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEnquiryStatus(enq.id, "archived")}
                        className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-3 py-1 text-[10px] font-semibold text-[#4E463F] uppercase transition hover:border-[#C2592B] hover:text-[#C2592B]"
                      >
                        Archive
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4 lg:col-span-5">
              <h2 className="inline-flex items-center gap-2 font-literary text-2xl font-semibold text-[#1F1B18]">
                <Users className="h-5 w-5 text-[#2E6F5E]" />
                <span>Newsletter Subscribers ({subscribers.length})</span>
              </h2>
              <div className="rounded-2xl border border-[#DFD1BE] bg-white p-5 shadow-xs">
                {subscribers.length === 0 ? (
                  <p className="text-sm text-[#7A6F64]">
                    No subscribers yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#E5DACB] text-xs">
                    {subscribers.map((sub) => (
                      <li
                        key={sub.id}
                        className="flex items-center justify-between gap-2 py-3"
                      >
                        <div>
                          <p className="font-medium text-[#1F1B18]">
                            {sub.email}
                          </p>
                          {sub.name && (
                            <p className="text-[#7A6F64]">{sub.name}</p>
                          )}
                          {sub.bookInterests && sub.bookInterests.length > 0 && (
                            <div className="mt-1 flex flex-wrap gap-1">
                              {sub.bookInterests.map((slug) => (
                                <span
                                  key={slug}
                                  className="rounded border border-[#C2592B]/30 bg-[#FFF1E6] px-1.5 py-0.5 text-[10px] font-medium text-[#C2592B]"
                                >
                                  Waitlist: {slug}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="rounded-md bg-[#F4ECE0] px-2 py-0.5 font-semibold text-[#4E463F] uppercase">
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
