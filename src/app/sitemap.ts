import type { MetadataRoute } from "next";
import { getBooks, getStories } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anuragverma.com";
  const [books, stories] = await Promise.all([getBooks(), getStories(false)]);

  const staticRoutes = [
    "",
    "/about",
    "/books",
    "/behind-the-pages",
    "/stories",
    "/journey",
    "/publisher",
    "/contact",
    "/terms",
    "/privacy",
    "/copyright",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const bookRoutes = books.map((book) => ({
    url: `${baseUrl}/books/${book.slug}`,
    lastModified: new Date(book.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const storyRoutes = stories.map((story) => ({
    url: `${baseUrl}/stories/${story.slug}`,
    lastModified: new Date(story.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...bookRoutes, ...storyRoutes];
}
