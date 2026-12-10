import type { Metadata } from "next";
import { getStories } from "@/lib/db";
import { StoriesClient } from "@/components/StoriesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Reading Room — Stories & Writings",
  description:
    "Short stories, emotional writings, poetry, shayari, and reflections by Anurag Verma in English and Hindi.",
};

export default function StoriesPage() {
  const stories = getStories(false);
  return <StoriesClient stories={stories} />;
}
