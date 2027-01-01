export type Locale = "en" | "hi";

export interface BilingualText {
  en: string;
  hi: string;
}

export interface BookEdition {
  language: Locale;
  enabled: boolean;
  title: string;
  subtitle: string;
  isbn: string;
  publicationDate: string;
  pages: string;
  format: string;
  description: string;
  authorNote: string;
  sampleExcerpt: string;
  frontCoverUrl: string;
  backCoverUrl: string;
  spreadCoverUrl?: string;
  audioUrl?: string;
  publisherName?: string;
  publisherWebsite?: string;
  amazonUrl: string;
  flipkartUrl: string;
  publisherUrl: string;
  priceDisplay: string;
}

export interface Book {
  id: string;
  slug: string;
  status: "published" | "coming_soon";
  featured: boolean;
  sortOrder: number;
  genre: BilingualText;
  publisherName: string;
  publisherWebsite: string;
  editions: {
    en: BookEdition;
    hi: BookEdition;
  };
  createdAt: string;
  updatedAt: string;
}

export type StoryCategory =
  | "short_stories"
  | "emotional_writings"
  | "life_relationships"
  | "poetry_shayari"
  | "reflections";

export interface Story {
  id: string;
  slug: string;
  language: Locale;
  category: StoryCategory;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  readingTimeMinutes: number;
  publishedDate: string;
  isPublished: boolean;
  featured: boolean;
  views: number;
  coverAccent: string;
  audioUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JourneyMilestone {
  id: string;
  year: string;
  phase: BilingualText;
  title: BilingualText;
  description: BilingualText;
  highlight: BilingualText;
  sortOrder: number;
}

export interface ReaderReview {
  id: string;
  readerName: string;
  location: string;
  bookSlug: string;
  bookTitle: string;
  rating: number;
  quote: BilingualText;
  featured: boolean;
}

export interface BioSection {
  id: string;
  key: string;
  title: BilingualText;
  content: BilingualText;
}

export interface AuthorFact {
  id: string;
  label: BilingualText;
  value: BilingualText;
}

export interface MediaAppearance {
  id: string;
  kind: "release" | "interview" | "podcast" | "press" | "event";
  date: string;
  outlet: string;
  title: BilingualText;
  description: BilingualText;
  url: string;
}

export interface BookDevelopmentStage {
  id: string;
  stage: BilingualText;
  detail: BilingualText;
  status: "completed" | "in_progress" | "upcoming";
  sortOrder: number;
}

export type BehindPagesCategory =
  | "announcement"
  | "writing_progress"
  | "about_book"
  | "author_note"
  | "sneak_peek"
  | "behind_the_pages"
  | "chapter_revisited"
  | "manuscript_words"
  | "story_behind_story"
  | "cover_reveal"
  | "publishing_diary";

export interface BehindPagesUpdate {
  id: string;
  category: BehindPagesCategory;
  date: string;
  title: BilingualText;
  body: BilingualText;
  excerptQuote?: BilingualText;
  pinned?: boolean;
}

export interface SiteSettings {
  authorName: BilingualText;
  authorTitle: BilingualText;
  heroEyebrow: BilingualText;
  heroTagline: BilingualText;
  heroSubtitle: BilingualText;
  heroQuote: BilingualText;
  authorPhotoUrl: string;
  authorPhotoCaption: BilingualText;
  shortBio: BilingualText;
  bioSections: BioSection[];
  literaryInterests: BilingualText[];
  authorFacts: AuthorFact[];
  publisherName: BilingualText;
  publisherTagline: BilingualText;
  publisherDescription: BilingualText;
  publisherWebsite: string;
  publisherEmail: string;
  publisherCity: BilingualText;
  publisherLogoUrl: string;
  contactEmail: string;
  instagramUrl: string;
  youtubeUrl: string;
  xUrl: string;
  goodreadsUrl: string;
  seoTitle: string;
  seoDescription: string;
  copyrightNotice: BilingualText;
  mediaAppearances?: MediaAppearance[];
  missingChaptersStages?: BookDevelopmentStage[];
  lettersBetweenPages?: BehindPagesUpdate[];
  copyOverrides?: Record<string, BilingualText>;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  enquiryType:
    | "book"
    | "signed_copy"
    | "speaking"
    | "collaboration"
    | "publisher_media"
    | "reader";
  subject: string;
  message: string;
  status: "unread" | "read" | "archived";
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  name: string;
  preferredLanguage: Locale;
  bookInterests?: string[];
  createdAt: string;
}
