import {
  getBooks,
  getJourney,
  getReviews,
  getSiteSettings,
  getStories,
} from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();
  const books = getBooks();
  const stories = getStories(false);
  const journey = getJourney();
  const reviews = getReviews();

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
