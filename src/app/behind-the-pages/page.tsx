import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBookBySlug, getSiteSettings } from "@/lib/db";
import { BehindThePagesSection } from "@/components/BehindThePagesSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Missing Chapters — Behind the Pages",
  description:
    "Follow the writing progress, author notes, first sneak peeks, and Letters Between the Pages for Anurag Verma's forthcoming book The Missing Chapters.",
};

export default async function BehindThePagesPage() {
  const [settings, book] = await Promise.all([
    getSiteSettings(),
    getBookBySlug("the-missing-chapters"),
  ]);

  return (
    <div className="bg-[#FBF7F0] py-10 text-[#1F1B18] sm:py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/books/the-missing-chapters"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C2592B] uppercase hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>The Missing Chapters · Book Page</span>
          </Link>
          {book && (
            <span className="rounded-full border border-[#9E3B52]/25 bg-[#FCEEF2] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#9E3B52] uppercase">
              Coming Soon · {book.editions.en.publicationDate}
            </span>
          )}
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#2B4C7E] uppercase">
            Forthcoming Book Journey
          </p>
          <h1 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-6xl">
            The Missing Chapters — Behind the Pages
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4E463F] sm:text-base">
            The Untold Stories Behind <em>The Last Goodbye I Never Got</em>.
            Follow the manuscript’s development stages, author reflections, and
            Letters Between the Pages as this book takes shape.
          </p>
        </div>

        <BehindThePagesSection settings={settings} />
      </div>
    </div>
  );
}
