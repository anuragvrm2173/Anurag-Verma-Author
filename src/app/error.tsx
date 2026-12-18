"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <div className="cinematic-vignette flex min-h-[70vh] items-center justify-center px-4 py-16 text-[#1F1B18]">
      <div className="w-full max-w-xl rounded-3xl border border-[#DFD1BE] bg-white p-8 text-center shadow-[0_24px_60px_-24px_rgba(31,27,24,0.16)] sm:p-11">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#9E3B52]/30 bg-[#FCEEF2] text-[#9E3B52]">
          <AlertCircle className="h-5 w-5" />
        </div>
        <p className="mt-4 text-xs font-semibold tracking-[0.24em] text-[#9E3B52] uppercase">
          Something Interrupted the Reading
        </p>
        <h1 className="mt-2 font-literary text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
          Unable to load this chapter right now.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4E463F]">
          A temporary issue occurred while fetching this page. You can retry
          loading it or return to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#4E463F] uppercase transition hover:border-[#C2592B] hover:text-[#C2592B]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
