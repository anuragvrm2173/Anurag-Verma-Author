import type { Metadata } from "next";
import { getStories } from "@/lib/db";
import { StoriesClient } from "@/components/StoriesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Reading Room — Stories & Writings",
  description:
    "Short stories, emotional writings, poetry, shayari, and reflections by Anurag Verma in English and Hindi.",
};

export default async function StoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [stories, sp] = await Promise.all([getStories(false), searchParams]);
  return <StoriesClient stories={stories} initialCategory={sp.category} />;
}
