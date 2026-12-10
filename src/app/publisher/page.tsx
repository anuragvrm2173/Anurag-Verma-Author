import type { Metadata } from "next";
import { getBooks, getSiteSettings } from "@/lib/db";
import { PublisherClient } from "@/components/PublisherClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Publisher & Publications",
  description:
    "Publisher details, imprint information, and published editions for Anurag Verma.",
};

export default function PublisherPage() {
  const settings = getSiteSettings();
  const books = getBooks();
  return <PublisherClient settings={settings} books={books} />;
}
