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
import { useDialogA11y } from "@/lib/useDialogA11y";
import { uploadMediaFile } from "@/lib/clientUpload";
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
    try {
      const uploaded = await uploadMediaFile(file);
      notify("Media uploaded & applied.");
      return uploaded.url;
    } catch {
      notify("Image upload failed.");
      return null;
    }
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
        <div className="fixed top-20 right-4 z-[80] flex items-center gap-2 rounded-full border border-[#2E6F5E]/35 bg-[#FFFFFF]/95 px-4 py-2 text-xs font-medium text-[#1F1B18] shadow-xl backdrop-blur-md">
          <Check className="h-3.5 w-3.5 text-[#2E6F5E]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Floating Author Live Studio Bar (visible when signed in) */}
      {isAdmin && !isOnAdminPage && (
        <div className="no-scrollbar fixed bottom-3 left-1/2 z-[70] flex max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-2 overflow-x-auto rounded-full border border-[#DFD1BE] bg-[#FFFDF9]/95 px-3 py-2 text-xs whitespace-nowrap text-[#1F1B18] shadow-[0_18px_42px_-12px_rgba(31,27,24,0.22)] backdrop-blur-md sm:bottom-4 sm:gap-3 sm:px-4">
          <span className="hidden items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#C2592B] uppercase md:inline-flex">
            <Pencil className="h-3 w-3" />
            <span>Author Studio</span>
          </span>

          <button
            type="button"
            onClick={() => setEditMode(!editMode)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition ${
              editMode
                ? "gold-shimmer-btn"
                : "border border-[#C2592B]/30 bg-[#FFF1E6] text-[#C2592B] hover:bg-[#C2592B] hover:text-white"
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

          <div className="flex items-center rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-0.5 text-[10px]">
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 font-medium transition ${
                locale === "en"
                  ? "bg-white font-semibold text-[#1F1B18] shadow-xs"
                  : "text-[#7A6F64]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("hi")}
              className={`rounded-full px-2.5 py-1 font-medium transition ${
                locale === "hi"
                  ? "bg-white font-semibold text-[#1F1B18] shadow-xs"
                  : "text-[#7A6F64]"
              }`}
            >
              हिं
            </button>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2B4C7E]/25 bg-[#EEF4FC] px-3 py-1.5 text-[11px] font-semibold text-[#2B4C7E] transition hover:bg-[#2B4C7E] hover:text-white"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>

          <button
            type="button"
            onClick={logout}
            title="Sign Out"
            aria-label="Sign Out"
            className="rounded-full border border-[#DFD1BE] p-1.5 text-[#7A6F64] transition hover:border-[#9E3B52]/50 hover:bg-[#FCEEF2] hover:text-[#9E3B52]"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Password Login Modal (accessible right from live site) */}
      {loginOpen && (
        <LoginDialogModal
          onClose={() => setLoginOpen(false)}
          onSubmit={handleLogin}
          password={password}
          setPassword={setPassword}
          authError={authError}
          authLoading={authLoading}
        />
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

function LoginDialogModal({
  onClose,
  onSubmit,
  password,
  setPassword,
  authError,
  authLoading,
}: {
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  password: string;
  setPassword: (value: string) => void;
  authError: string;
  authLoading: boolean;
}) {
  const dialogRef = useDialogA11y(true, onClose);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="author-visual-login-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1F1B18]/45 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-md rounded-2xl border border-[#DFD1BE] bg-[#FFFDF9] p-7 text-[#1F1B18] shadow-[0_28px_70px_-20px_rgba(31,27,24,0.28)] sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
            <Lock className="h-4 w-4" />
            <span>Author Visual Editor</span>
          </div>
          <button
            type="button"
            aria-label="Close login modal"
            onClick={onClose}
            className="rounded-full border border-[#DFD1BE] p-1.5 text-[#7A6F64] transition hover:border-[#C2592B] hover:text-[#C2592B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <h3
          id="author-visual-login-title"
          className="mt-3 font-literary text-2xl font-semibold text-[#1F1B18]"
        >
          Enter Passphrase to Edit Live Website
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#4E463F]">
          Once signed in, click any text, heading, photo, book, or story
          directly on the website to edit it in English or Hindi.
        </p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input
            type="password"
            required
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Author passphrase"
            className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
          />
          {authError && (
            <p className="text-xs font-semibold text-[#9E3B52]">{authError}</p>
          )}
          <button
            type="submit"
            disabled={authLoading}
            className="gold-shimmer-btn w-full rounded-full py-3 text-xs font-semibold tracking-[0.18em] uppercase disabled:opacity-60"
          >
            {authLoading ? "Verifying..." : "Unlock Live Editor"}
          </button>
        </form>
      </div>
    </div>
  );
}
