import {
  getBooks,
  getJourney,
  getReviews,
  getSiteSettings,
  getStories,
} from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, books, stories, journey, reviews] = await Promise.all([
    getSiteSettings(),
    getBooks(),
    getStories(false),
    getJourney(),
    getReviews(),
  ]);

  return (
    <HomeClient
      settings={settings}
      books={books}
      stories={stories}
      journey={journey}
      reviews={reviews}
    />
  );
}
