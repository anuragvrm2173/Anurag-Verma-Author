"use client";

import React, { createContext, useContext, useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Check,
  Eye,
  LayoutDashboard,
  Lock,
  LogOut,
  Pencil,
  X,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import type {
  BilingualText,
  Book,
  JourneyMilestone,
  ReaderReview,
  SiteSettings,
  Story,
} from "@/lib/types";

interface AdminEditContextValue {
  isAdmin: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  settings: SiteSettings;
  setSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  openLoginModal: () => void;
  logout: () => Promise<void>;
  notify: (msg: string) => void;
  saveSettings: (next: SiteSettings) => Promise<boolean>;
  saveCopyOverride: (key: string, val: BilingualText) => Promise<boolean>;
  saveBook: (book: Book) => Promise<Book | null>;
  saveStory: (story: Story) => Promise<Story | null>;
  saveJourney: (item: JourneyMilestone) => Promise<JourneyMilestone | null>;
  deleteJourney: (id: string) => Promise<boolean>;
  saveReview: (rev: ReaderReview) => Promise<ReaderReview | null>;
  deleteReview: (id: string) => Promise<boolean>;
  uploadImage: (file: File) => Promise<string | null>;
}

const AdminEditContext = createContext<AdminEditContextValue | null>(null);

export function AdminEditProvider({
  initialIsAdmin,
  initialSettings,
  children,
}: {
  initialIsAdmin: boolean;
  initialSettings: SiteSettings;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const [, startTransition] = useTransition();

  const [isAdmin, setIsAdmin] = useState(initialIsAdmin);
  const [prevInitialIsAdmin, setPrevInitialIsAdmin] = useState(initialIsAdmin);
  const [editMode, setEditModeState] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [prevInitialSettings, setPrevInitialSettings] =
    useState<SiteSettings>(initialSettings);
  const [loginOpen, setLoginOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [toast, setToast] = useState("");

  if (initialIsAdmin !== prevInitialIsAdmin) {
    setPrevInitialIsAdmin(initialIsAdmin);
    setIsAdmin(initialIsAdmin);
  }
  if (initialSettings !== prevInitialSettings) {
    setPrevInitialSettings(initialSettings);
    setSettings(initialSettings);
  }

  function refreshView() {
    startTransition(() => {
      router.refresh();
    });
  }

  useEffect(() => {
    if (!isAdmin) return;
    const saved = sessionStorage.getItem("anurag_visual_edit_mode");
    if (saved === "1") {
      queueMicrotask(() => setEditModeState(true));
    }
  }, [isAdmin]);

  const setEditMode = (v: boolean) => {
    setEditModeState(v);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("anurag_visual_edit_mode", v ? "1" : "0");
    }
  };

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Invalid password");
      }
      setIsAdmin(true);
      setEditMode(true);
      setLoginOpen(false);
      setPassword("");
      notify("Visual Edit Mode enabled. Click anything on the page to edit.");
      refreshView();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setAuthLoading(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsAdmin(false);
    setEditMode(false);
    notify("Signed out of Author Editor.");
    refreshView();
  }

  async function saveSettings(next: SiteSettings): Promise<boolean> {
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    if (res.status === 401) {
      setIsAdmin(false);
      setLoginOpen(true);
      notify("Session expired — please sign in again.");
      return false;
    }
    if (!res.ok) {
      notify("Failed to save changes.");
      return false;
    }
    const saved = (await res.json()) as SiteSettings;
    setSettings(saved);
    notify("Saved to website.");
    refreshView();
    return true;
  }

  async function saveCopyOverride(
    key: string,
    val: BilingualText
  ): Promise<boolean> {
    const next: SiteSettings = {
      ...settings,
      copyOverrides: {
        ...(settings.copyOverrides || {}),
        [key]: val,
      },
    };
    return saveSettings(next);
  }

  async function saveBook(book: Book): Promise<Book | null> {
    const res = await fetch("/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    if (res.status === 401) {
      setIsAdmin(false);
      setLoginOpen(true);
      notify("Session expired — please sign in again.");
      return null;
    }
    if (!res.ok) {
      notify("Failed to save book.");
      return null;
    }
    const saved = (await res.json()) as Book;
    notify("Book updated live.");
    refreshView();
    return saved;
  }

  async function saveStory(story: Story): Promise<Story | null> {
    const res = await fetch("/api/stories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(story),
    });
    if (res.status === 401) {
      setIsAdmin(false);
      setLoginOpen(true);
      notify("Session expired — please sign in again.");
      return null;
    }
    if (!res.ok) {
      notify("Failed to save story.");
      return null;
    }
    const saved = (await res.json()) as Story;
    notify("Story updated live.");
    refreshView();
    return saved;
  }

  async function saveJourney(
    item: JourneyMilestone
  ): Promise<JourneyMilestone | null> {
    const res = await fetch("/api/journey", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (res.status === 401) {
      setIsAdmin(false);
      setLoginOpen(true);
      notify("Session expired — please sign in again.");
      return null;
    }
    if (!res.ok) {
      notify("Failed to save milestone.");
      return null;
    }
    const saved = (await res.json()) as JourneyMilestone;
    notify("Journey milestone saved.");
    refreshView();
    return saved;
  }

  async function deleteJourney(id: string): Promise<boolean> {
    const res = await fetch(`/api/journey?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) return false;
    notify("Milestone removed.");
    refreshView();
    return true;
  }

  async function saveReview(rev: ReaderReview): Promise<ReaderReview | null> {
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rev),
    });
    if (res.status === 401) {
      setIsAdmin(false);
      setLoginOpen(true);
      notify("Session expired — please sign in again.");
      return null;
    }
    if (!res.ok) {
      notify("Failed to save review.");
      return null;
    }
    const saved = (await res.json()) as ReaderReview;
    notify("Reader review saved.");
    refreshView();
    return saved;
  }

  async function deleteReview(id: string): Promise<boolean> {
    const res = await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) return false;
    notify("Review removed.");
    refreshView();
    return true;
  }

  async function uploadImage(file: File): Promise<string | null> {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (!res.ok) {
      notify("Image upload failed.");
      return null;
    }
    const data = (await res.json()) as { url: string };
    notify("Image uploaded & applied.");
    return data.url;
  }

  const isOnAdminPage = pathname.startsWith("/admin");

  return (
    <AdminEditContext.Provider
      value={{
        isAdmin,
        setIsAdmin,
        editMode: isAdmin && editMode && !isOnAdminPage,
        setEditMode,
        settings,
        setSettings,
        openLoginModal: () => setLoginOpen(true),
        logout,
        notify,
        saveSettings,
        saveCopyOverride,
        saveBook,
        saveStory,
        saveJourney,
        deleteJourney,
        saveReview,
        deleteReview,
        uploadImage,
      }}
    >
      {children}

      {/* Live Toast */}
      {toast && (
        <div className="fixed top-20 right-4 z-[80] flex items-center gap-2 rounded-full border border-[#D4C5A5]/45 bg-[#191817]/95 px-4 py-2 text-xs text-[#D4C5A5] shadow-2xl backdrop-blur-md">
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Floating Author Live Studio Bar (visible when signed in) */}
      {isAdmin && !isOnAdminPage && (
        <div className="no-scrollbar fixed bottom-3 left-1/2 z-[70] flex max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-2 overflow-x-auto rounded-full border border-[#D4C5A5]/40 bg-[#151515]/95 px-3 py-2 text-xs whitespace-nowrap text-[#F1EBDD] shadow-2xl sm:bottom-4 sm:gap-3 sm:px-4">
          <span className="hidden items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#D4C5A5] uppercase md:inline-flex">
            <Pencil className="h-3 w-3" />
            <span>Author Studio</span>
          </span>

          <button
            type="button"
            onClick={() => setEditMode(!editMode)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition ${
              editMode
                ? "bg-[#D4C5A5] text-[#151515]"
                : "border border-[#D4C5A5]/35 bg-[#292725] text-[#D4C5A5] hover:border-[#D4C5A5]"
            }`}
          >
            {editMode ? (
              <>
                <Pencil className="h-3 w-3" />
                <span>Editing: ON</span>
              </>
            ) : (
              <>
                <Eye className="h-3 w-3" />
                <span>Edit This Page</span>
              </>
            )}
          </button>

          <div className="flex items-center rounded-full border border-[#D4C5A5]/25 bg-[#292725]/70 p-0.5 text-[10px]">
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2 py-1 ${
                locale === "en"
                  ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                  : "text-[#F1EBDD]/70"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("hi")}
              className={`rounded-full px-2 py-1 ${
                locale === "hi"
                  ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                  : "text-[#F1EBDD]/70"
              }`}
            >
              हिं
            </button>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C5A5]/25 px-3 py-1.5 text-[11px] text-[#F1EBDD]/90 hover:border-[#D4C5A5] hover:text-[#D4C5A5]"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>

          <button
            type="button"
            onClick={logout}
            title="Sign Out"
            className="rounded-full border border-[#D4C5A5]/20 p-1.5 text-[#F1EBDD]/70 hover:border-rose-400/50 hover:text-rose-300"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Password Login Modal (accessible right from live site) */}
      {loginOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#D4C5A5]/30 bg-[#191817] p-7 sm:p-9 gold-glow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] text-[#D4C5A5] uppercase">
                <Lock className="h-4 w-4" />
                <span>Author Visual Editor</span>
              </div>
              <button
                type="button"
                onClick={() => setLoginOpen(false)}
                className="rounded-full p-1 text-[#F1EBDD]/60 hover:text-[#F1EBDD]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 className="mt-3 font-literary text-2xl text-[#F1EBDD]">
              Enter Passphrase to Edit Live Website
            </h3>
            <p className="mt-1.5 text-xs text-[#F1EBDD]/70">
              Once signed in, click any text, heading, photo, book, or story
              directly on the website to edit it in English or Hindi.
            </p>
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <input
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Author passphrase"
                className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-4 py-3 text-sm text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
              />
              {authError && (
                <p className="text-xs text-rose-300">{authError}</p>
              )}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-full bg-[#D4C5A5] py-3 text-xs font-semibold tracking-[0.18em] text-[#151515] uppercase transition hover:bg-[#e6d8ba]"
              >
                {authLoading ? "Verifying..." : "Unlock Live Editor"}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminEditContext.Provider>
  );
}

export function useAdminEdit() {
  const ctx = useContext(AdminEditContext);
  if (!ctx) {
    throw new Error("useAdminEdit must be used within AdminEditProvider");
  }
  return ctx;
}
