import crypto from "node:crypto";
import { z } from "zod";
import type {
  Book,
  JourneyMilestone,
  ReaderReview,
  SiteSettings,
  Story,
} from "./types";

/* ---------------- Constant-Time Comparison ---------------- */

export function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/* ---------------- Sliding-Window Rate Limiter ---------------- */

interface RateBucket {
  timestamps: number[];
}

const RATE_STORE_KEY = "__anuragAuthorRateStore";
const MAX_BUCKETS = 2000;

function getRateStore(): Map<string, RateBucket> {
  const g = globalThis as unknown as Record<
    string,
    Map<string, RateBucket> | undefined
  >;
  if (!g[RATE_STORE_KEY]) {
    g[RATE_STORE_KEY] = new Map<string, RateBucket>();
  }
  return g[RATE_STORE_KEY]!;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unknown";
}

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number; remaining: number } {
  const store = getRateStore();
  const now = Date.now();
  const cutoff = now - windowMs;

  if (store.size > MAX_BUCKETS) {
    for (const [bucketKey, bucket] of store.entries()) {
      const fresh = bucket.timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        store.delete(bucketKey);
      } else {
        bucket.timestamps = fresh;
      }
      if (store.size <= MAX_BUCKETS / 2) break;
    }
  }

  const bucket = store.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);

  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    store.set(key, bucket);
    return { allowed: false, retryAfterSeconds, remaining: 0 };
  }

  bucket.timestamps.push(now);
  store.set(key, bucket);
  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: Math.max(0, maxRequests - bucket.timestamps.length),
  };
}

/* ---------------- Safe URL & Honeypot Helpers ---------------- */

const SAFE_DATA_IMAGE_RE =
  /^data:image\/(png|jpeg|jpg|webp|avif|gif);base64,[A-Za-z0-9+/=\s]+$/i;

export function isSafeUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (SAFE_DATA_IMAGE_RE.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function sanitizeSafeUrl(value: string | undefined | null): string {
  if (!value) return "";
  const trimmed = value.trim();
  return isSafeUrl(trimmed) ? trimmed : "";
}

export function isHoneypotTriggered(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

/* ---------------- Zod Validation Schemas ---------------- */

const safeUrlString = z
  .string()
  .trim()
  .max(2048)
  .refine(isSafeUrl, {
    message: "Only relative paths (/) or https/http URLs are permitted.",
  });

const optionalSafeUrlString = z
  .string()
  .trim()
  .max(2048)
  .refine(isSafeUrl, {
    message: "Only relative paths (/) or https/http URLs are permitted.",
  })
  .optional()
  .default("");

export const bilingualTextSchema = z.object({
  en: z.string().max(15000),
  hi: z.string().max(15000),
});

export const bookEditionSchema = z.object({
  language: z.enum(["en", "hi"]),
  enabled: z.boolean(),
  title: z.string().trim().max(300),
  subtitle: z.string().trim().max(500),
  isbn: z.string().trim().max(80),
  publicationDate: z.string().trim().max(100),
  pages: z.string().trim().max(80),
  format: z.string().trim().max(160),
  description: z.string().max(10000),
  authorNote: z.string().max(5000),
  sampleExcerpt: z.string().max(30000),
  frontCoverUrl: optionalSafeUrlString,
  backCoverUrl: optionalSafeUrlString,
  spreadCoverUrl: optionalSafeUrlString.optional(),
  audioUrl: optionalSafeUrlString.optional(),
  publisherName: z.string().trim().max(200).optional(),
  publisherWebsite: optionalSafeUrlString.optional(),
  amazonUrl: optionalSafeUrlString,
  flipkartUrl: optionalSafeUrlString,
  publisherUrl: optionalSafeUrlString,
  priceDisplay: z.string().trim().max(80),
});

export const bookSchema = z.object({
  id: z.string().trim().min(1).max(120),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, or hyphens."),
  status: z.enum(["published", "coming_soon"]),
  featured: z.boolean(),
  sortOrder: z.number().int().min(0).max(9999),
  genre: bilingualTextSchema,
  publisherName: z.string().trim().max(200),
  publisherWebsite: optionalSafeUrlString,
  editions: z.object({
    en: bookEditionSchema,
    hi: bookEditionSchema,
  }),
  createdAt: z.string().max(80).optional().default(() => new Date().toISOString()),
  updatedAt: z.string().max(80).optional().default(() => new Date().toISOString()),
}) satisfies z.ZodType<Book>;

export const storySchema = z.object({
  id: z.string().trim().min(1).max(120),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, or hyphens."),
  language: z.enum(["en", "hi"]),
  category: z.enum([
    "short_stories",
    "emotional_writings",
    "life_relationships",
    "poetry_shayari",
    "reflections",
  ]),
  title: z.string().trim().min(1).max(300),
  subtitle: z.string().trim().max(500),
  excerpt: z.string().trim().max(2000),
  content: z.string().min(1).max(120000),
  readingTimeMinutes: z.number().int().min(1).max(240),
  publishedDate: z.string().trim().max(60),
  isPublished: z.boolean(),
  featured: z.boolean(),
  views: z.number().int().min(0).optional().default(0),
  coverAccent: z
    .string()
    .trim()
    .max(30)
    .regex(/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/, "Accent must be a valid hex color.")
    .optional()
    .default("#C2592B"),
  audioUrl: optionalSafeUrlString.optional(),
  createdAt: z.string().max(80).optional().default(() => new Date().toISOString()),
  updatedAt: z.string().max(80).optional().default(() => new Date().toISOString()),
}) satisfies z.ZodType<Story>;

export const journeyMilestoneSchema = z.object({
  id: z.string().trim().min(1).max(120),
  year: z.string().trim().min(1).max(80),
  phase: bilingualTextSchema,
  title: bilingualTextSchema,
  description: bilingualTextSchema,
  highlight: bilingualTextSchema,
  sortOrder: z.number().int().min(0).max(9999),
}) satisfies z.ZodType<JourneyMilestone>;

export const readerReviewSchema = z.object({
  id: z.string().trim().min(1).max(120),
  readerName: z.string().trim().min(1).max(140),
  location: z.string().trim().max(140),
  bookSlug: z.string().trim().min(1).max(140),
  bookTitle: z.string().trim().min(1).max(240),
  rating: z.number().int().min(1).max(5),
  quote: bilingualTextSchema,
  featured: z.boolean(),
}) satisfies z.ZodType<ReaderReview>;

export const mediaAppearanceSchema = z.object({
  id: z.string().trim().min(1).max(120),
  kind: z.enum(["release", "interview", "podcast", "press", "event"]),
  date: z.string().trim().max(80),
  outlet: z.string().trim().min(1).max(160),
  title: bilingualTextSchema,
  description: bilingualTextSchema,
  url: optionalSafeUrlString,
});

export const bookDevelopmentStageSchema = z.object({
  id: z.string().trim().min(1).max(120),
  stage: bilingualTextSchema,
  detail: bilingualTextSchema,
  status: z.enum(["completed", "in_progress", "upcoming"]),
  sortOrder: z.number().int().min(0).max(999),
});

export const behindPagesUpdateSchema = z.object({
  id: z.string().trim().min(1).max(120),
  category: z.enum([
    "announcement",
    "writing_progress",
    "about_book",
    "author_note",
    "sneak_peek",
    "behind_the_pages",
    "chapter_revisited",
    "manuscript_words",
    "story_behind_story",
    "cover_reveal",
    "publishing_diary",
  ]),
  date: z.string().trim().max(80),
  title: bilingualTextSchema,
  body: bilingualTextSchema,
  excerptQuote: bilingualTextSchema.optional(),
  pinned: z.boolean().optional(),
});

export const siteSettingsSchema = z.object({
  authorName: bilingualTextSchema,
  authorTitle: bilingualTextSchema,
  heroEyebrow: bilingualTextSchema,
  heroTagline: bilingualTextSchema,
  heroSubtitle: bilingualTextSchema,
  heroQuote: bilingualTextSchema,
  authorPhotoUrl: safeUrlString,
  authorPhotoCaption: bilingualTextSchema,
  shortBio: bilingualTextSchema,
  bioSections: z.array(
    z.object({
      id: z.string().trim().min(1).max(80),
      key: z.string().trim().min(1).max(80),
      title: bilingualTextSchema,
      content: bilingualTextSchema,
    })
  ),
  literaryInterests: z.array(bilingualTextSchema),
  authorFacts: z.array(
    z.object({
      id: z.string().trim().min(1).max(80),
      label: bilingualTextSchema,
      value: bilingualTextSchema,
    })
  ),
  publisherName: bilingualTextSchema,
  publisherTagline: bilingualTextSchema,
  publisherDescription: bilingualTextSchema,
  publisherWebsite: optionalSafeUrlString,
  publisherEmail: z.string().trim().max(180),
  publisherCity: bilingualTextSchema,
  publisherLogoUrl: optionalSafeUrlString,
  contactEmail: z.string().trim().max(180),
  instagramUrl: optionalSafeUrlString,
  youtubeUrl: optionalSafeUrlString,
  xUrl: optionalSafeUrlString,
  goodreadsUrl: optionalSafeUrlString,
  seoTitle: z.string().trim().min(1).max(200),
  seoDescription: z.string().trim().min(1).max(500),
  copyrightNotice: bilingualTextSchema,
  mediaAppearances: z.array(mediaAppearanceSchema).optional(),
  missingChaptersStages: z.array(bookDevelopmentStageSchema).optional(),
  lettersBetweenPages: z.array(behindPagesUpdateSchema).optional(),
  copyOverrides: z.record(z.string(), bilingualTextSchema).optional(),
}) satisfies z.ZodType<SiteSettings>;

export const enquiryCreateSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  enquiryType: z
    .enum([
      "book",
      "signed_copy",
      "speaking",
      "collaboration",
      "publisher_media",
      "reader",
    ])
    .optional()
    .default("reader"),
  subject: z.string().trim().max(200).optional().default("Website Message"),
  message: z.string().trim().min(5, "Message must be at least 5 characters.").max(4000),
  website: z.string().optional(),
});

export const enquiryUpdateSchema = z.object({
  id: z.string().trim().min(1).max(120),
  status: z.enum(["unread", "read", "archived"]),
});

export const subscriberCreateSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address.").max(180),
  name: z.string().trim().max(120).optional().default(""),
  preferredLanguage: z.enum(["en", "hi"]).optional().default("en"),
  bookInterest: z.string().trim().max(120).optional().default(""),
  website: z.string().optional(),
});
