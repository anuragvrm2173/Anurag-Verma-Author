import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import {
  DEFAULT_BOOKS,
  DEFAULT_JOURNEY,
  DEFAULT_REVIEWS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_STORIES,
} from "./seed";
import type {
  Book,
  Enquiry,
  JourneyMilestone,
  Locale,
  ReaderReview,
  SiteSettings,
  Story,
  Subscriber,
} from "./types";

function resolveDbPath(): { dir: string; file: string } {
  if (process.env.VERCEL) {
    const dir = path.join(os.tmpdir(), "anurag-author-data");
    return { dir, file: path.join(dir, "author.db") };
  }
  const localDir = path.join(process.cwd(), "data");
  try {
    if (!fs.existsSync(/*turbopackIgnore: true*/ localDir)) {
      fs.mkdirSync(/*turbopackIgnore: true*/ localDir, { recursive: true });
    }
    fs.accessSync(/*turbopackIgnore: true*/ localDir, fs.constants.W_OK);
    return { dir: localDir, file: path.join(localDir, "author.db") };
  } catch {
    const tmpDir = path.join(os.tmpdir(), "anurag-author-data");
    return { dir: tmpDir, file: path.join(tmpDir, "author.db") };
  }
}

declare global {
  var __authorDb: DatabaseSync | undefined;
  var __authorDbInitialized: boolean | undefined;
}

function getDb(): DatabaseSync {
  const { dir, file } = resolveDbPath();
  if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ dir, { recursive: true });
  }
  if (!globalThis.__authorDb) {
    globalThis.__authorDb = new DatabaseSync(file);
    try {
      globalThis.__authorDb.exec("PRAGMA journal_mode = WAL;");
    } catch {
      // Fallback to default journal mode if WAL is unsupported on tmpfs
    }
    globalThis.__authorDb.exec("PRAGMA foreign_keys = ON;");
  }
  if (!globalThis.__authorDbInitialized) {
    initializeSchema(globalThis.__authorDb);
    globalThis.__authorDbInitialized = true;
  }
  return globalThis.__authorDb;
}

function initializeSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS books (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      status TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      data TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS stories (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      language TEXT NOT NULL,
      category TEXT NOT NULL,
      is_published INTEGER NOT NULL DEFAULT 1,
      featured INTEGER NOT NULL DEFAULT 0,
      views INTEGER NOT NULL DEFAULT 0,
      published_date TEXT NOT NULL,
      data TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS journey (
      id TEXT PRIMARY KEY,
      sort_order INTEGER NOT NULL DEFAULT 0,
      data TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      data TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      enquiry_type TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'unread',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      preferred_language TEXT NOT NULL DEFAULT 'en',
      book_interests TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS analytics (
      key TEXT PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 0
    );
  `);

  // Safe migration for existing databases missing book_interests
  const subCols = db
    .prepare("PRAGMA table_info(subscribers)")
    .all() as { name: string }[];
  if (!subCols.some((c) => c.name === "book_interests")) {
    db.exec(
      "ALTER TABLE subscribers ADD COLUMN book_interests TEXT NOT NULL DEFAULT '[]';"
    );
  }

  const now = new Date().toISOString();

  const settingsRow = db
    .prepare("SELECT id FROM site_settings WHERE id = 1")
    .get();
  if (!settingsRow) {
    db.prepare(
      "INSERT INTO site_settings (id, data, updated_at) VALUES (1, ?, ?)"
    ).run(JSON.stringify(DEFAULT_SITE_SETTINGS), now);
  }

  const bookCount = db
    .prepare("SELECT COUNT(*) as cnt FROM books")
    .get() as { cnt: number };
  if (bookCount.cnt === 0) {
    const insertBook = db.prepare(
      "INSERT INTO books (id, slug, status, featured, sort_order, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    for (const book of DEFAULT_BOOKS) {
      insertBook.run(
        book.id,
        book.slug,
        book.status,
        book.featured ? 1 : 0,
        book.sortOrder,
        JSON.stringify(book),
        book.createdAt,
        book.updatedAt
      );
    }
  }

  const storyCount = db
    .prepare("SELECT COUNT(*) as cnt FROM stories")
    .get() as { cnt: number };
  if (storyCount.cnt === 0) {
    const insertStory = db.prepare(
      "INSERT INTO stories (id, slug, language, category, is_published, featured, views, published_date, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    for (const story of DEFAULT_STORIES) {
      insertStory.run(
        story.id,
        story.slug,
        story.language,
        story.category,
        story.isPublished ? 1 : 0,
        story.featured ? 1 : 0,
        story.views,
        story.publishedDate,
        JSON.stringify(story),
        story.createdAt,
        story.updatedAt
      );
    }
  }

  const journeyCount = db
    .prepare("SELECT COUNT(*) as cnt FROM journey")
    .get() as { cnt: number };
  if (journeyCount.cnt === 0) {
    const insertJourney = db.prepare(
      "INSERT INTO journey (id, sort_order, data) VALUES (?, ?, ?)"
    );
    for (const item of DEFAULT_JOURNEY) {
      insertJourney.run(item.id, item.sortOrder, JSON.stringify(item));
    }
  }

  const reviewCount = db
    .prepare("SELECT COUNT(*) as cnt FROM reviews")
    .get() as { cnt: number };
  if (reviewCount.cnt === 0) {
    const insertReview = db.prepare(
      "INSERT INTO reviews (id, data) VALUES (?, ?)"
    );
    for (const rev of DEFAULT_REVIEWS) {
      insertReview.run(rev.id, JSON.stringify(rev));
    }
  }

  db.prepare(
    "INSERT OR IGNORE INTO analytics (key, count) VALUES ('site_visits', 1240)"
  ).run();
}

export function getSiteSettings(): SiteSettings {
  const db = getDb();
  const row = db
    .prepare("SELECT data FROM site_settings WHERE id = 1")
    .get() as { data: string } | undefined;
  if (!row) return DEFAULT_SITE_SETTINGS;
  return { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(row.data) };
}

export function updateSiteSettings(settings: SiteSettings): SiteSettings {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    "INSERT INTO site_settings (id, data, updated_at) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at"
  ).run(JSON.stringify(settings), now);
  return settings;
}

export function getBooks(): Book[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT data FROM books ORDER BY sort_order ASC, created_at ASC")
    .all() as { data: string }[];
  return rows.map((r) => JSON.parse(r.data) as Book);
}

export function getBookBySlug(slug: string): Book | null {
  const db = getDb();
  const row = db
    .prepare("SELECT data FROM books WHERE slug = ?")
    .get(slug) as { data: string } | undefined;
  return row ? (JSON.parse(row.data) as Book) : null;
}

export function saveBook(book: Book): Book {
  const db = getDb();
  const now = new Date().toISOString();
  const record: Book = {
    ...book,
    id: book.id || `book-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: book.createdAt || now,
    updatedAt: now,
  };
  db.prepare(
    `INSERT INTO books (id, slug, status, featured, sort_order, data, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       slug = excluded.slug,
       status = excluded.status,
       featured = excluded.featured,
       sort_order = excluded.sort_order,
       data = excluded.data,
       updated_at = excluded.updated_at`
  ).run(
    record.id,
    record.slug,
    record.status,
    record.featured ? 1 : 0,
    record.sortOrder,
    JSON.stringify(record),
    record.createdAt,
    record.updatedAt
  );
  return record;
}

export function deleteBook(id: string): void {
  const db = getDb();
  db.prepare("DELETE FROM books WHERE id = ?").run(id);
}

export function getStories(includeUnpublished = false): Story[] {
  const db = getDb();
  const sql = includeUnpublished
    ? "SELECT data, views FROM stories ORDER BY published_date DESC, created_at DESC"
    : "SELECT data, views FROM stories WHERE is_published = 1 ORDER BY published_date DESC, created_at DESC";
  const rows = db.prepare(sql).all() as { data: string; views: number }[];
  return rows.map((r) => {
    const parsed = JSON.parse(r.data) as Story;
    return { ...parsed, views: r.views };
  });
}

export function getStoryBySlug(slug: string): Story | null {
  const db = getDb();
  const row = db
    .prepare("SELECT data, views FROM stories WHERE slug = ?")
    .get(slug) as { data: string; views: number } | undefined;
  if (!row) return null;
  const parsed = JSON.parse(row.data) as Story;
  return { ...parsed, views: row.views };
}

export function incrementStoryViews(slug: string): void {
  const db = getDb();
  db.prepare("UPDATE stories SET views = views + 1 WHERE slug = ?").run(slug);
}

export function saveStory(story: Story): Story {
  const db = getDb();
  const now = new Date().toISOString();
  const record: Story = {
    ...story,
    id: story.id || `story-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: story.createdAt || now,
    updatedAt: now,
  };
  db.prepare(
    `INSERT INTO stories (id, slug, language, category, is_published, featured, views, published_date, data, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       slug = excluded.slug,
       language = excluded.language,
       category = excluded.category,
       is_published = excluded.is_published,
       featured = excluded.featured,
       published_date = excluded.published_date,
       data = excluded.data,
       updated_at = excluded.updated_at`
  ).run(
    record.id,
    record.slug,
    record.language,
    record.category,
    record.isPublished ? 1 : 0,
    record.featured ? 1 : 0,
    record.views || 0,
    record.publishedDate,
    JSON.stringify(record),
    record.createdAt,
    record.updatedAt
  );
  return record;
}

export function deleteStory(id: string): void {
  const db = getDb();
  db.prepare("DELETE FROM stories WHERE id = ?").run(id);
}

export function getJourney(): JourneyMilestone[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT data FROM journey ORDER BY sort_order ASC")
    .all() as { data: string }[];
  return rows.map((r) => JSON.parse(r.data) as JourneyMilestone);
}

export function saveJourneyMilestone(
  item: JourneyMilestone
): JourneyMilestone {
  const db = getDb();
  const record: JourneyMilestone = {
    ...item,
    id: item.id || `j-${crypto.randomUUID().slice(0, 8)}`,
  };
  db.prepare(
    `INSERT INTO journey (id, sort_order, data)
     VALUES (?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       sort_order = excluded.sort_order,
       data = excluded.data`
  ).run(record.id, record.sortOrder, JSON.stringify(record));
  return record;
}

export function deleteJourneyMilestone(id: string): void {
  const db = getDb();
  db.prepare("DELETE FROM journey WHERE id = ?").run(id);
}

export function getReviews(): ReaderReview[] {
  const db = getDb();
  const rows = db.prepare("SELECT data FROM reviews").all() as {
    data: string;
  }[];
  return rows.map((r) => JSON.parse(r.data) as ReaderReview);
}

export function saveReview(review: ReaderReview): ReaderReview {
  const db = getDb();
  const record: ReaderReview = {
    ...review,
    id: review.id || `rev-${crypto.randomUUID().slice(0, 8)}`,
  };
  db.prepare(
    `INSERT INTO reviews (id, data) VALUES (?, ?)
     ON CONFLICT(id) DO UPDATE SET data = excluded.data`
  ).run(record.id, JSON.stringify(record));
  return record;
}

export function deleteReview(id: string): void {
  const db = getDb();
  db.prepare("DELETE FROM reviews WHERE id = ?").run(id);
}

export function createEnquiry(input: {
  name: string;
  email: string;
  enquiryType: Enquiry["enquiryType"];
  subject: string;
  message: string;
}): Enquiry {
  const db = getDb();
  const record: Enquiry = {
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    name: input.name,
    email: input.email,
    enquiryType: input.enquiryType,
    subject: input.subject,
    message: input.message,
    status: "unread",
    createdAt: new Date().toISOString(),
  };
  db.prepare(
    "INSERT INTO enquiries (id, name, email, enquiry_type, subject, message, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
  ).run(
    record.id,
    record.name,
    record.email,
    record.enquiryType,
    record.subject,
    record.message,
    record.status,
    record.createdAt
  );
  return record;
}

export function getEnquiries(): Enquiry[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM enquiries ORDER BY created_at DESC")
    .all() as {
    id: string;
    name: string;
    email: string;
    enquiry_type: Enquiry["enquiryType"];
    subject: string;
    message: string;
    status: Enquiry["status"];
    created_at: string;
  }[];
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    enquiryType: r.enquiry_type,
    subject: r.subject,
    message: r.message,
    status: r.status,
    createdAt: r.created_at,
  }));
}

export function updateEnquiryStatus(
  id: string,
  status: Enquiry["status"]
): void {
  const db = getDb();
  db.prepare("UPDATE enquiries SET status = ? WHERE id = ?").run(status, id);
}

export function addSubscriber(
  email: string,
  name = "",
  preferredLanguage: Locale = "en",
  bookInterest = ""
): Subscriber {
  const db = getDb();
  const normalized = email.toLowerCase().trim();
  const existing = db
    .prepare("SELECT book_interests FROM subscribers WHERE email = ?")
    .get(normalized) as { book_interests?: string } | undefined;

  let interests: string[] = [];
  if (existing?.book_interests) {
    try {
      interests = JSON.parse(existing.book_interests) as string[];
    } catch {
      interests = [];
    }
  }
  if (bookInterest && !interests.includes(bookInterest)) {
    interests.push(bookInterest);
  }

  const id = `sub-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO subscribers (id, email, name, preferred_language, book_interests, created_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET
       name = CASE WHEN excluded.name != '' THEN excluded.name ELSE subscribers.name END,
       preferred_language = excluded.preferred_language,
       book_interests = excluded.book_interests`
  ).run(
    id,
    normalized,
    name.trim(),
    preferredLanguage,
    JSON.stringify(interests),
    now
  );
  const row = db
    .prepare("SELECT * FROM subscribers WHERE email = ?")
    .get(normalized) as {
    id: string;
    email: string;
    name: string;
    preferred_language: Locale;
    book_interests: string;
    created_at: string;
  };
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    preferredLanguage: row.preferred_language,
    bookInterests: JSON.parse(row.book_interests || "[]") as string[],
    createdAt: row.created_at,
  };
}

export function getSubscribers(): Subscriber[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM subscribers ORDER BY created_at DESC")
    .all() as {
    id: string;
    email: string;
    name: string;
    preferred_language: Locale;
    book_interests?: string;
    created_at: string;
  }[];
  return rows.map((r) => ({
    id: r.id,
    email: r.email,
    name: r.name,
    preferredLanguage: r.preferred_language,
    bookInterests: JSON.parse(r.book_interests || "[]") as string[],
    createdAt: r.created_at,
  }));
}

export function recordVisit(key = "site_visits"): number {
  const db = getDb();
  db.prepare(
    "INSERT INTO analytics (key, count) VALUES (?, 1) ON CONFLICT(key) DO UPDATE SET count = count + 1"
  ).run(key);
  const row = db
    .prepare("SELECT count FROM analytics WHERE key = ?")
    .get(key) as { count: number } | undefined;
  return row?.count ?? 0;
}

export function getAnalyticsSummary() {
  const db = getDb();
  const visits =
    (
      db
        .prepare("SELECT count FROM analytics WHERE key = 'site_visits'")
        .get() as { count: number } | undefined
    )?.count ?? 0;
  const totalStoryViews =
    (
      db.prepare("SELECT SUM(views) as total FROM stories").get() as {
        total: number | null;
      }
    )?.total ?? 0;
  const bookCount = (
    db.prepare("SELECT COUNT(*) as cnt FROM books").get() as { cnt: number }
  ).cnt;
  const storyCount = (
    db.prepare("SELECT COUNT(*) as cnt FROM stories").get() as { cnt: number }
  ).cnt;
  const unreadEnquiries = (
    db
      .prepare(
        "SELECT COUNT(*) as cnt FROM enquiries WHERE status = 'unread'"
      )
      .get() as { cnt: number }
  ).cnt;
  const subscriberCount = (
    db.prepare("SELECT COUNT(*) as cnt FROM subscribers").get() as {
      cnt: number;
    }
  ).cnt;

  return {
    visits,
    totalStoryViews,
    bookCount,
    storyCount,
    unreadEnquiries,
    subscriberCount,
  };
}
