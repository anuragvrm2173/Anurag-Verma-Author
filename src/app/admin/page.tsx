import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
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
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Author Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return (
      <AdminDashboardClient
        initiallyAuthenticated={false}
        initialSettings={getSiteSettings()}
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

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  const uploads = fs.existsSync(uploadDir)
    ? fs
        .readdirSync(uploadDir)
        .filter((f) => /\.(jpg|jpeg|png|webp|avif)$/i.test(f))
        .map((f) => ({ name: f, url: `/uploads/${f}` }))
    : [];

  return (
    <AdminDashboardClient
      initiallyAuthenticated={true}
      initialSettings={getSiteSettings()}
      initialBooks={getBooks()}
      initialStories={getStories(true)}
      initialJourney={getJourney()}
      initialReviews={getReviews()}
      initialEnquiries={getEnquiries()}
      initialSubscribers={getSubscribers()}
      initialAnalytics={getAnalyticsSummary()}
      initialUploads={uploads}
    />
  );
}
