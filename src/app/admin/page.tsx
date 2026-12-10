import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getAnalyticsSummary,
  getBooks,
  getEnquiries,
  getJourney,
  getReviews,
  getSiteSettings,
  getStories,
  getSubscribers,
} from "@/lib/db";
import { listUploadedMedia } from "@/lib/uploads";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Author Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    const settings = await getSiteSettings();
    return (
      <AdminDashboardClient
        initiallyAuthenticated={false}
        initialSettings={settings}
        initialBooks={[]}
        initialStories={[]}
        initialJourney={[]}
        initialReviews={[]}
        initialEnquiries={[]}
        initialSubscribers={[]}
        initialAnalytics={{
          visits: 0,
          totalStoryViews: 0,
          bookCount: 0,
          storyCount: 0,
          unreadEnquiries: 0,
          subscriberCount: 0,
        }}
        initialUploads={[]}
      />
    );
  }

  const [
    settings,
    books,
    stories,
    journey,
    reviews,
    enquiries,
    subscribers,
    analytics,
    uploads,
  ] = await Promise.all([
    getSiteSettings(),
    getBooks(),
    getStories(true),
    getJourney(),
    getReviews(),
    getEnquiries(),
    getSubscribers(),
    getAnalyticsSummary(),
    listUploadedMedia(),
  ]);

  return (
    <AdminDashboardClient
      initiallyAuthenticated={true}
      initialSettings={settings}
      initialBooks={books}
      initialStories={stories}
      initialJourney={journey}
      initialReviews={reviews}
      initialEnquiries={enquiries}
      initialSubscribers={subscribers}
      initialAnalytics={analytics}
      initialUploads={uploads}
    />
  );
}
