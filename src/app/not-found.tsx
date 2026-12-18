import Link from "next/link";
import { ArrowLeft, BookOpen, Feather } from "lucide-react";

export default function NotFound() {
  return (
    <div className="cinematic-vignette flex min-h-[72vh] items-center justify-center px-4 py-16 text-[#1F1B18]">
      <div className="w-full max-w-2xl rounded-3xl border border-[#DFD1BE] bg-white/90 p-8 text-center shadow-[0_24px_60px_-24px_rgba(31,27,24,0.16)] sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C2592B]/30 bg-[#FFF1E6] text-[#C2592B]">
          <Feather className="h-6 w-6" />
        </div>
        <p className="mt-5 text-xs font-semibold tracking-[0.26em] text-[#C2592B] uppercase">
          404 · Unwritten Page / पृष्ठ उपलब्ध नहीं है
        </p>
        <h1 className="mt-3 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-5xl">
          This page has wandered off the manuscript.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#4E463F] sm:text-base">
          The story, book, or chapter you are looking for may have moved or does
          not exist yet. Return to the Reading Room or explore the published
          books.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="gold-shimmer-btn inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#2B4C7E] uppercase transition hover:bg-[#2B4C7E] hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Explore Books</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
