import type { Metadata } from "next";
import { getBooks, getSiteSettings } from "@/lib/db";
import { BooksClient } from "@/components/BooksClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Books",
  description:
    "Published and upcoming books by Anurag Verma in English and Hindi editions.",
};

export default async function BooksPage() {
  const [books, settings] = await Promise.all([getBooks(), getSiteSettings()]);
  return <BooksClient books={books} settings={settings} />;
}
