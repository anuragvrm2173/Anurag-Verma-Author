import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBookBySlug, getReviews, getSiteSettings } from "@/lib/db";
import { BookDetailClient } from "@/components/BookDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) return { title: "Book Not Found" };
  return {
    title: book.editions.en.title,
    description: book.editions.en.description,
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) notFound();

  const [settings, allReviews] = await Promise.all([
    getSiteSettings(),
    getReviews(),
  ]);
  const reviews = allReviews.filter((r) => r.bookSlug === book.slug);

  return (
    <BookDetailClient book={book} settings={settings} reviews={reviews} />
  );
}
