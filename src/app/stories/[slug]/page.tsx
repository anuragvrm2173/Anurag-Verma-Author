import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getStories, getStoryBySlug, incrementStoryViews } from "@/lib/db";
import { StoryReaderClient } from "@/components/StoryReaderClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  if (!story || !story.isPublished) return { title: "Story Not Found" };
  return {
    title: story.title,
    description: story.excerpt,
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  if (!story || !story.isPublished) notFound();

  await incrementStoryViews(slug);

  const related = (await getStories(false))
    .filter((s) => s.slug !== story.slug)
    .slice(0, 2);

  return <StoryReaderClient story={story} related={related} />;
}
