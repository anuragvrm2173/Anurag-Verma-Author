import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { unstable_cache } from "next/cache";
import { cache } from "react";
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

function getPostgresUrl(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || undefined;
}

declare global {
  var __pgSql: NeonQueryFunction<false, false> | undefined;
  var __pgInitPromise: Promise<void> | undefined;
  var __pgDisabledLocal: boolean | undefined;
  var __authorDb: DatabaseSync | undefined;
  var __authorDbInitialized: boolean | undefined;
}

function getPg(): NeonQueryFunction<false, false> {
  if (!globalThis.__pgSql) {
    const url = getPostgresUrl();
    if (!url) {
      throw new Error("DATABASE_URL is not configured.");
    }
    globalThis.__pgSql = neon(url);
  }
  return globalThis.__pgSql;
}

async function ensurePgInitialized(): Promise<NeonQueryFunction<false, false>> {
  const sql = getPg();
  if (!globalThis.__pgInitPromise) {
    globalThis.__pgInitPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS site_settings (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          data TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS books (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          status TEXT NOT NULL,
          featured INTEGER NOT NULL DEFAULT 0,
          sort_order INTEGER NOT NULL DEFAULT 0,
          data TEXT NOT NULL,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
      await sql`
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
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS journey (
          id TEXT PRIMARY KEY,
          sort_order INTEGER NOT NULL DEFAULT 0,
          data TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS reviews (
          id TEXT PRIMARY KEY,
          data TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS enquiries (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          enquiry_type TEXT NOT NULL,
          subject TEXT NOT NULL,
          message TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'unread',
          created_at TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS subscribers (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL DEFAULT '',
          preferred_language TEXT NOT NULL DEFAULT 'en',
          book_interests TEXT NOT NULL DEFAULT '[]',
          created_at TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS analytics (
          key TEXT PRIMARY KEY,
          count INTEGER NOT NULL DEFAULT 0
        )
      `;

      const now = new Date().toISOString();

      const settingsRows = (await sql`
        SELECT id FROM site_settings WHERE id = 1
      `) as { id: number }[];
      if (settingsRows.length === 0) {
        await sql`
          INSERT INTO site_settings (id, data, updated_at)
          VALUES (1, ${JSON.stringify(DEFAULT_SITE_SETTINGS)}, ${now})
          ON CONFLICT (id) DO NOTHING
        `;
      }

      const [bookCnt] = (await sql`SELECT COUNT(*)::int AS cnt FROM books`) as {
        cnt: number;
      }[];
      if (!bookCnt || bookCnt.cnt === 0) {
        for (const book of DEFAULT_BOOKS) {
          await sql`
            INSERT INTO books (id, slug, status, featured, sort_order, data, created_at, updated_at)
            VALUES (
              ${book.id},
              ${book.slug},
              ${book.status},
              ${book.featured ? 1 : 0},
              ${book.sortOrder},
              ${JSON.stringify(book)},
              ${book.createdAt},
              ${book.updatedAt}
            )
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      const [storyCnt] =
        (await sql`SELECT COUNT(*)::int AS cnt FROM stories`) as {
          cnt: number;
        }[];
      if (!storyCnt || storyCnt.cnt === 0) {
        for (const story of DEFAULT_STORIES) {
          await sql`
            INSERT INTO stories (id, slug, language, category, is_published, featured, views, published_date, data, created_at, updated_at)
            VALUES (
              ${story.id},
              ${story.slug},
              ${story.language},
              ${story.category},
              ${story.isPublished ? 1 : 0},
              ${story.featured ? 1 : 0},
              ${story.views},
              ${story.publishedDate},
              ${JSON.stringify(story)},
              ${story.createdAt},
              ${story.updatedAt}
            )
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      const [journeyCnt] =
        (await sql`SELECT COUNT(*)::int AS cnt FROM journey`) as {
          cnt: number;
        }[];
      if (!journeyCnt || journeyCnt.cnt === 0) {
        for (const item of DEFAULT_JOURNEY) {
          await sql`
            INSERT INTO journey (id, sort_order, data)
            VALUES (${item.id}, ${item.sortOrder}, ${JSON.stringify(item)})
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      const [reviewCnt] =
        (await sql`SELECT COUNT(*)::int AS cnt FROM reviews`) as {
          cnt: number;
        }[];
      if (!reviewCnt || reviewCnt.cnt === 0) {
        for (const rev of DEFAULT_REVIEWS) {
          await sql`
            INSERT INTO reviews (id, data)
            VALUES (${rev.id}, ${JSON.stringify(rev)})
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      await sql`
        INSERT INTO analytics (key, count)
        VALUES ('site_visits', 1240)
        ON CONFLICT (key) DO NOTHING
      `;
    })().catch((err) => {
      globalThis.__pgInitPromise = undefined;
      throw err;
    });
  }
  await globalThis.__pgInitPromise;
  return sql;
}

async function getPgIfReady(): Promise<NeonQueryFunction<false, false> | null> {
  if (!getPostgresUrl()) return null;
  if (!process.env.VERCEL && globalThis.__pgDisabledLocal) return null;
  try {
    return await ensurePgInitialized();
  } catch (err) {
    if (!process.env.VERCEL) {
      globalThis.__pgDisabledLocal = true;
      console.warn(
        "[db] Neon Postgres unreachable locally; falling back to SQLite:",
        err instanceof Error ? err.message : err
      );
      return null;
    }
    throw err;
  }
}

/* ---------------- Local SQLite fallback when DATABASE_URL is absent ---------------- */

function resolveSqlitePath(): { dir: string; file: string } {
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

function getSqlite(): DatabaseSync {
  const { dir, file } = resolveSqlitePath();
  if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ dir, { recursive: true });
  }
  if (!globalThis.__authorDb) {
    globalThis.__authorDb = new DatabaseSync(file);
    try {
      globalThis.__authorDb.exec("PRAGMA journal_mode = WAL;");
    } catch {
      // Fallback
    }
    globalThis.__authorDb.exec("PRAGMA foreign_keys = ON;");
  }
  if (!globalThis.__authorDbInitialized) {
    initializeSqliteSchema(globalThis.__authorDb);
    globalThis.__authorDbInitialized = true;
  }
  return globalThis.__authorDb;
}

function initializeSqliteSchema(db: DatabaseSync) {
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

  const now = new Date().toISOString();
  const settingsRow = db.prepare("SELECT id FROM site_settings WHERE id = 1").get();
  if (!settingsRow) {
    db.prepare("INSERT INTO site_settings (id, data, updated_at) VALUES (1, ?, ?)").run(
      JSON.stringify(DEFAULT_SITE_SETTINGS),
      now
    );
  }
  const bookCount = db.prepare("SELECT COUNT(*) as cnt FROM books").get() as { cnt: number };
  if (bookCount.cnt === 0) {
    const stmt = db.prepare(
      "INSERT INTO books (id, slug, status, featured, sort_order, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    for (const book of DEFAULT_BOOKS) {
      stmt.run(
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
  const storyCount = db.prepare("SELECT COUNT(*) as cnt FROM stories").get() as { cnt: number };
  if (storyCount.cnt === 0) {
    const stmt = db.prepare(
      "INSERT INTO stories (id, slug, language, category, is_published, featured, views, published_date, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    for (const story of DEFAULT_STORIES) {
      stmt.run(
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
  const journeyCount = db.prepare("SELECT COUNT(*) as cnt FROM journey").get() as { cnt: number };
  if (journeyCount.cnt === 0) {
    const stmt = db.prepare("INSERT INTO journey (id, sort_order, data) VALUES (?, ?, ?)");
    for (const item of DEFAULT_JOURNEY) {
      stmt.run(item.id, item.sortOrder, JSON.stringify(item));
    }
  }
  const reviewCount = db.prepare("SELECT COUNT(*) as cnt FROM reviews").get() as { cnt: number };
  if (reviewCount.cnt === 0) {
    const stmt = db.prepare("INSERT INTO reviews (id, data) VALUES (?, ?)");
    for (const rev of DEFAULT_REVIEWS) {
      stmt.run(rev.id, JSON.stringify(rev));
    }
  }
  db.prepare("INSERT OR IGNORE INTO analytics (key, count) VALUES ('site_visits', 1240)").run();
}

/* ---------------- Public Async Data API ---------------- */

async function readSiteSettingsRaw(): Promise<SiteSettings> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`SELECT data FROM site_settings WHERE id = 1`) as {
      data: string;
    }[];
    if (!rows[0]) return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(rows[0].data) };
  }
  const db = getSqlite();
  const row = db.prepare("SELECT data FROM site_settings WHERE id = 1").get() as
    | { data: string }
    | undefined;
  if (!row) return DEFAULT_SITE_SETTINGS;
  return { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(row.data) };
}

const getCachedSiteSettings = unstable_cache(
  readSiteSettingsRaw,
  ["site-settings"],
  { tags: ["site-settings"], revalidate: 300 }
);

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  return getCachedSiteSettings();
});

export async function updateSiteSettings(
  settings: SiteSettings
): Promise<SiteSettings> {
  const now = new Date().toISOString();
  const payload = JSON.stringify(settings);
  const sql = await getPgIfReady();
  if (sql) {
    await sql`
      INSERT INTO site_settings (id, data, updated_at)
      VALUES (1, ${payload}, ${now})
      ON CONFLICT (id) DO UPDATE SET
        data = EXCLUDED.data,
        updated_at = EXCLUDED.updated_at
    `;
    return settings;
  }
  const db = getSqlite();
  db.prepare(
    "INSERT INTO site_settings (id, data, updated_at) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at"
  ).run(payload, now);
  return settings;
}

async function readBooksRaw(): Promise<Book[]> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`
      SELECT data FROM books ORDER BY sort_order ASC, created_at ASC
    `) as { data: string }[];
    return rows.map((r) => JSON.parse(r.data) as Book);
  }
  const db = getSqlite();
  const rows = db
    .prepare("SELECT data FROM books ORDER BY sort_order ASC, created_at ASC")
    .all() as { data: string }[];
  return rows.map((r) => JSON.parse(r.data) as Book);
}

const getCachedBooks = unstable_cache(readBooksRaw, ["books-list"], {
  tags: ["books"],
  revalidate: 300,
});

export const getBooks = cache(async (): Promise<Book[]> => {
  return getCachedBooks();
});

async function readBookBySlugRaw(slug: string): Promise<Book | null> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`SELECT data FROM books WHERE slug = ${slug}`) as {
      data: string;
    }[];
    return rows[0] ? (JSON.parse(rows[0].data) as Book) : null;
  }
  const db = getSqlite();
  const row = db
    .prepare("SELECT data FROM books WHERE slug = ?")
    .get(slug) as { data: string } | undefined;
  return row ? (JSON.parse(row.data) as Book) : null;
}

export const getBookBySlug = cache(async (slug: string): Promise<Book | null> => {
  const cached = unstable_cache(
    () => readBookBySlugRaw(slug),
    ["book-by-slug", slug],
    { tags: ["books"], revalidate: 300 }
  );
  return cached();
});

export async function saveBook(book: Book): Promise<Book> {
  const now = new Date().toISOString();
  const record: Book = {
    ...book,
    id: book.id || `book-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: book.createdAt || now,
    updatedAt: now,
  };
  const payload = JSON.stringify(record);
  const sql = await getPgIfReady();
  if (sql) {
    await sql`
      INSERT INTO books (id, slug, status, featured, sort_order, data, created_at, updated_at)
      VALUES (
        ${record.id},
        ${record.slug},
        ${record.status},
        ${record.featured ? 1 : 0},
        ${record.sortOrder},
        ${payload},
        ${record.createdAt},
        ${record.updatedAt}
      )
      ON CONFLICT (id) DO UPDATE SET
        slug = EXCLUDED.slug,
        status = EXCLUDED.status,
        featured = EXCLUDED.featured,
        sort_order = EXCLUDED.sort_order,
        data = EXCLUDED.data,
        updated_at = EXCLUDED.updated_at
    `;
    return record;
  }
  const db = getSqlite();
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
    payload,
    record.createdAt,
    record.updatedAt
  );
  return record;
}

export async function deleteBook(id: string): Promise<void> {
  const sql = await getPgIfReady();
  if (sql) {
    await sql`DELETE FROM books WHERE id = ${id}`;
    return;
  }
  const db = getSqlite();
  db.prepare("DELETE FROM books WHERE id = ?").run(id);
}

async function readStoriesRaw(includeUnpublished = false): Promise<Story[]> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (
      includeUnpublished
        ? await sql`SELECT data, views FROM stories ORDER BY published_date DESC, created_at DESC`
        : await sql`SELECT data, views FROM stories WHERE is_published = 1 ORDER BY published_date DESC, created_at DESC`
    ) as { data: string; views: number }[];
    return rows.map((r) => ({ ...(JSON.parse(r.data) as Story), views: r.views }));
  }
  const db = getSqlite();
  const query = includeUnpublished
    ? "SELECT data, views FROM stories ORDER BY published_date DESC, created_at DESC"
    : "SELECT data, views FROM stories WHERE is_published = 1 ORDER BY published_date DESC, created_at DESC";
  const rows = db.prepare(query).all() as { data: string; views: number }[];
  return rows.map((r) => ({ ...(JSON.parse(r.data) as Story), views: r.views }));
}

const getCachedPublishedStories = unstable_cache(
  () => readStoriesRaw(false),
  ["stories-published"],
  { tags: ["stories"], revalidate: 300 }
);

export const getStories = cache(
  async (includeUnpublished = false): Promise<Story[]> => {
    if (includeUnpublished) {
      return readStoriesRaw(true);
    }
    return getCachedPublishedStories();
  }
);

async function readStoryBySlugRaw(slug: string): Promise<Story | null> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`
      SELECT data, views FROM stories WHERE slug = ${slug}
    `) as { data: string; views: number }[];
    if (!rows[0]) return null;
    return { ...(JSON.parse(rows[0].data) as Story), views: rows[0].views };
  }
  const db = getSqlite();
  const row = db
    .prepare("SELECT data, views FROM stories WHERE slug = ?")
    .get(slug) as { data: string; views: number } | undefined;
  if (!row) return null;
  return { ...(JSON.parse(row.data) as Story), views: row.views };
}

export const getStoryBySlug = cache(
  async (slug: string): Promise<Story | null> => {
    const cached = unstable_cache(
      () => readStoryBySlugRaw(slug),
      ["story-by-slug", slug],
      { tags: ["stories"], revalidate: 300 }
    );
    return cached();
  }
);

export async function incrementStoryViews(slug: string): Promise<void> {
  const sql = await getPgIfReady();
  if (sql) {
    await sql`UPDATE stories SET views = views + 1 WHERE slug = ${slug}`;
    return;
  }
  const db = getSqlite();
  db.prepare("UPDATE stories SET views = views + 1 WHERE slug = ?").run(slug);
}

export async function saveStory(story: Story): Promise<Story> {
  const now = new Date().toISOString();
  const record: Story = {
    ...story,
    id: story.id || `story-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: story.createdAt || now,
    updatedAt: now,
  };
  const payload = JSON.stringify(record);
  const sql = await getPgIfReady();
  if (sql) {
    await sql`
      INSERT INTO stories (id, slug, language, category, is_published, featured, views, published_date, data, created_at, updated_at)
      VALUES (
        ${record.id},
        ${record.slug},
        ${record.language},
        ${record.category},
        ${record.isPublished ? 1 : 0},
        ${record.featured ? 1 : 0},
        ${record.views || 0},
        ${record.publishedDate},
        ${payload},
        ${record.createdAt},
        ${record.updatedAt}
      )
      ON CONFLICT (id) DO UPDATE SET
        slug = EXCLUDED.slug,
        language = EXCLUDED.language,
        category = EXCLUDED.category,
        is_published = EXCLUDED.is_published,
        featured = EXCLUDED.featured,
        published_date = EXCLUDED.published_date,
        data = EXCLUDED.data,
        updated_at = EXCLUDED.updated_at
    `;
    return record;
  }
  const db = getSqlite();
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
    payload,
    record.createdAt,
    record.updatedAt
  );
  return record;
}

export async function deleteStory(id: string): Promise<void> {
  const sql = await getPgIfReady();
  if (sql) {
    await sql`DELETE FROM stories WHERE id = ${id}`;
    return;
  }
  const db = getSqlite();
  db.prepare("DELETE FROM stories WHERE id = ?").run(id);
}

async function readJourneyRaw(): Promise<JourneyMilestone[]> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`SELECT data FROM journey ORDER BY sort_order ASC`) as {
      data: string;
    }[];
    return rows.map((r) => JSON.parse(r.data) as JourneyMilestone);
  }
  const db = getSqlite();
  const rows = db
    .prepare("SELECT data FROM journey ORDER BY sort_order ASC")
    .all() as { data: string }[];
  return rows.map((r) => JSON.parse(r.data) as JourneyMilestone);
}

const getCachedJourney = unstable_cache(readJourneyRaw, ["journey-list"], {
  tags: ["journey"],
  revalidate: 300,
});

export const getJourney = cache(async (): Promise<JourneyMilestone[]> => {
  return getCachedJourney();
});

export async function saveJourneyMilestone(
  item: JourneyMilestone
): Promise<JourneyMilestone> {
  const record: JourneyMilestone = {
    ...item,
    id: item.id || `j-${crypto.randomUUID().slice(0, 8)}`,
  };
  const payload = JSON.stringify(record);
  const sql = await getPgIfReady();
  if (sql) {
    await sql`
      INSERT INTO journey (id, sort_order, data)
      VALUES (${record.id}, ${record.sortOrder}, ${payload})
      ON CONFLICT (id) DO UPDATE SET
        sort_order = EXCLUDED.sort_order,
        data = EXCLUDED.data
    `;
    return record;
  }
  const db = getSqlite();
  db.prepare(
    `INSERT INTO journey (id, sort_order, data)
     VALUES (?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       sort_order = excluded.sort_order,
       data = excluded.data`
  ).run(record.id, record.sortOrder, payload);
  return record;
}

export async function deleteJourneyMilestone(id: string): Promise<void> {
  const sql = await getPgIfReady();
  if (sql) {
    await sql`DELETE FROM journey WHERE id = ${id}`;
    return;
  }
  const db = getSqlite();
  db.prepare("DELETE FROM journey WHERE id = ?").run(id);
}

async function readReviewsRaw(): Promise<ReaderReview[]> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`SELECT data FROM reviews`) as { data: string }[];
    return rows.map((r) => JSON.parse(r.data) as ReaderReview);
  }
  const db = getSqlite();
  const rows = db.prepare("SELECT data FROM reviews").all() as {
    data: string;
  }[];
  return rows.map((r) => JSON.parse(r.data) as ReaderReview);
}

const getCachedReviews = unstable_cache(readReviewsRaw, ["reviews-list"], {
  tags: ["reviews"],
  revalidate: 300,
});

export const getReviews = cache(async (): Promise<ReaderReview[]> => {
  return getCachedReviews();
});

export async function saveReview(review: ReaderReview): Promise<ReaderReview> {
  const record: ReaderReview = {
    ...review,
    id: review.id || `rev-${crypto.randomUUID().slice(0, 8)}`,
  };
  const payload = JSON.stringify(record);
  const sql = await getPgIfReady();
  if (sql) {
    await sql`
      INSERT INTO reviews (id, data)
      VALUES (${record.id}, ${payload})
      ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
    `;
    return record;
  }
  const db = getSqlite();
  db.prepare(
    `INSERT INTO reviews (id, data) VALUES (?, ?)
     ON CONFLICT(id) DO UPDATE SET data = excluded.data`
  ).run(record.id, payload);
  return record;
}

export async function deleteReview(id: string): Promise<void> {
  const sql = await getPgIfReady();
  if (sql) {
    await sql`DELETE FROM reviews WHERE id = ${id}`;
    return;
  }
  const db = getSqlite();
  db.prepare("DELETE FROM reviews WHERE id = ?").run(id);
}

export async function createEnquiry(input: {
  name: string;
  email: string;
  enquiryType: Enquiry["enquiryType"];
  subject: string;
  message: string;
}): Promise<Enquiry> {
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
  const sql = await getPgIfReady();
  if (sql) {
    await sql`
      INSERT INTO enquiries (id, name, email, enquiry_type, subject, message, status, created_at)
      VALUES (${record.id}, ${record.name}, ${record.email}, ${record.enquiryType}, ${record.subject}, ${record.message}, ${record.status}, ${record.createdAt})
    `;
    return record;
  }
  const db = getSqlite();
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

export async function getEnquiries(): Promise<Enquiry[]> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`
      SELECT * FROM enquiries ORDER BY created_at DESC
    `) as {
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
  const db = getSqlite();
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

export async function updateEnquiryStatus(
  id: string,
  status: Enquiry["status"]
): Promise<void> {
  const sql = await getPgIfReady();
  if (sql) {
    await sql`UPDATE enquiries SET status = ${status} WHERE id = ${id}`;
    return;
  }
  const db = getSqlite();
  db.prepare("UPDATE enquiries SET status = ? WHERE id = ?").run(status, id);
}

export async function addSubscriber(
  email: string,
  name = "",
  preferredLanguage: Locale = "en",
  bookInterest = ""
): Promise<Subscriber> {
  const normalized = email.toLowerCase().trim();
  const trimmedName = name.trim();
  const id = `sub-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();

  const sql = await getPgIfReady();
  if (sql) {
    const existingRows = (await sql`
      SELECT book_interests FROM subscribers WHERE email = ${normalized}
    `) as { book_interests?: string }[];
    let interests: string[] = [];
    if (existingRows[0]?.book_interests) {
      try {
        interests = JSON.parse(existingRows[0].book_interests) as string[];
      } catch {
        interests = [];
      }
    }
    if (bookInterest && !interests.includes(bookInterest)) {
      interests.push(bookInterest);
    }
    await sql`
      INSERT INTO subscribers (id, email, name, preferred_language, book_interests, created_at)
      VALUES (${id}, ${normalized}, ${trimmedName}, ${preferredLanguage}, ${JSON.stringify(interests)}, ${now})
      ON CONFLICT (email) DO UPDATE SET
        name = CASE WHEN EXCLUDED.name != '' THEN EXCLUDED.name ELSE subscribers.name END,
        preferred_language = EXCLUDED.preferred_language,
        book_interests = EXCLUDED.book_interests
    `;
    const rows = (await sql`
      SELECT * FROM subscribers WHERE email = ${normalized}
    `) as {
      id: string;
      email: string;
      name: string;
      preferred_language: Locale;
      book_interests: string;
      created_at: string;
    }[];
    const row = rows[0];
    return {
      id: row.id,
      email: row.email,
      name: row.name,
      preferredLanguage: row.preferred_language,
      bookInterests: JSON.parse(row.book_interests || "[]") as string[],
      createdAt: row.created_at,
    };
  }

  const db = getSqlite();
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
    trimmedName,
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

export async function getSubscribers(): Promise<Subscriber[]> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`
      SELECT * FROM subscribers ORDER BY created_at DESC
    `) as {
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
  const db = getSqlite();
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

export async function recordVisit(key = "site_visits"): Promise<number> {
  const sql = await getPgIfReady();
  if (sql) {
    const rows = (await sql`
      INSERT INTO analytics (key, count)
      VALUES (${key}, 1)
      ON CONFLICT (key) DO UPDATE SET count = analytics.count + 1
      RETURNING count
    `) as { count: number }[];
    return rows[0]?.count ?? 0;
  }
  const db = getSqlite();
  db.prepare(
    "INSERT INTO analytics (key, count) VALUES (?, 1) ON CONFLICT(key) DO UPDATE SET count = count + 1"
  ).run(key);
  const row = db
    .prepare("SELECT count FROM analytics WHERE key = ?")
    .get(key) as { count: number } | undefined;
  return row?.count ?? 0;
}

export async function getAnalyticsSummary() {
  const sql = await getPgIfReady();
  if (sql) {
    const [visitRows, storyRows, bookRows, unreadRows, subRows] =
      await Promise.all([
        sql`SELECT count FROM analytics WHERE key = 'site_visits'`,
        sql`SELECT COALESCE(SUM(views), 0)::int AS total, COUNT(*)::int AS cnt FROM stories`,
        sql`SELECT COUNT(*)::int AS cnt FROM books`,
        sql`SELECT COUNT(*)::int AS cnt FROM enquiries WHERE status = 'unread'`,
        sql`SELECT COUNT(*)::int AS cnt FROM subscribers`,
      ]);

    const visits = (visitRows as { count: number }[])[0]?.count ?? 0;
    const storyStats = (storyRows as { total: number; cnt: number }[])[0];
    const booksCount = (bookRows as { cnt: number }[])[0]?.cnt ?? 0;
    const unreadCount = (unreadRows as { cnt: number }[])[0]?.cnt ?? 0;
    const subscribersCount = (subRows as { cnt: number }[])[0]?.cnt ?? 0;

    return {
      visits,
      totalStoryViews: storyStats?.total ?? 0,
      bookCount: booksCount,
      storyCount: storyStats?.cnt ?? 0,
      unreadEnquiries: unreadCount,
      subscriberCount: subscribersCount,
    };
  }

  const db = getSqlite();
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
      .prepare("SELECT COUNT(*) as cnt FROM enquiries WHERE status = 'unread'")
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

export interface BackupSnapshot {
  version: number;
  exportedAt: string;
  settings: SiteSettings;
  books: Book[];
  stories: Story[];
  journey: JourneyMilestone[];
  reviews: ReaderReview[];
  enquiries: Enquiry[];
  subscribers: Subscriber[];
  siteVisits: number;
}

export async function exportBackupSnapshot(): Promise<BackupSnapshot> {
  const [
    settings,
    books,
    stories,
    journey,
    reviews,
    enquiries,
    subscribers,
    analytics,
  ] = await Promise.all([
    readSiteSettingsRaw(),
    readBooksRaw(),
    readStoriesRaw(true),
    readJourneyRaw(),
    readReviewsRaw(),
    getEnquiries(),
    getSubscribers(),
    getAnalyticsSummary(),
  ]);

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    settings,
    books,
    stories,
    journey,
    reviews,
    enquiries,
    subscribers,
    siteVisits: analytics.visits,
  };
}

export async function importBackupSnapshot(snapshot: {
  settings?: SiteSettings;
  books?: Book[];
  stories?: Story[];
  journey?: JourneyMilestone[];
  reviews?: ReaderReview[];
  enquiries?: Enquiry[];
  subscribers?: Subscriber[];
  siteVisits?: number;
}): Promise<{
  restored: {
    settings: boolean;
    books: number;
    stories: number;
    journey: number;
    reviews: number;
    enquiries: number;
    subscribers: number;
  };
}> {
  let restoredSettings = false;
  if (snapshot.settings) {
    await updateSiteSettings(snapshot.settings);
    restoredSettings = true;
  }

  for (const book of snapshot.books ?? []) {
    await saveBook(book);
  }
  for (const story of snapshot.stories ?? []) {
    await saveStory(story);
  }
  for (const item of snapshot.journey ?? []) {
    await saveJourneyMilestone(item);
  }
  for (const review of snapshot.reviews ?? []) {
    await saveReview(review);
  }

  const sql = await getPgIfReady();
  let restoredEnquiries = 0;
  let restoredSubscribers = 0;

  if (sql) {
    for (const enq of snapshot.enquiries ?? []) {
      await sql`
        INSERT INTO enquiries (id, name, email, enquiry_type, subject, message, status, created_at)
        VALUES (${enq.id}, ${enq.name}, ${enq.email}, ${enq.enquiryType}, ${enq.subject}, ${enq.message}, ${enq.status}, ${enq.createdAt})
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          email = EXCLUDED.email,
          enquiry_type = EXCLUDED.enquiry_type,
          subject = EXCLUDED.subject,
          message = EXCLUDED.message,
          status = EXCLUDED.status
      `;
      restoredEnquiries++;
    }
    for (const sub of snapshot.subscribers ?? []) {
      await sql`
        INSERT INTO subscribers (id, email, name, preferred_language, book_interests, created_at)
        VALUES (${sub.id}, ${sub.email}, ${sub.name}, ${sub.preferredLanguage}, ${JSON.stringify(sub.bookInterests ?? [])}, ${sub.createdAt})
        ON CONFLICT (email) DO UPDATE SET
          name = EXCLUDED.name,
          preferred_language = EXCLUDED.preferred_language,
          book_interests = EXCLUDED.book_interests
      `;
      restoredSubscribers++;
    }
    if (typeof snapshot.siteVisits === "number" && snapshot.siteVisits >= 0) {
      await sql`
        INSERT INTO analytics (key, count)
        VALUES ('site_visits', ${snapshot.siteVisits})
        ON CONFLICT (key) DO UPDATE SET
          count = GREATEST(analytics.count, EXCLUDED.count)
      `;
    }
  } else {
    const db = getSqlite();
    for (const enq of snapshot.enquiries ?? []) {
      db.prepare(
        "INSERT INTO enquiries (id, name, email, enquiry_type, subject, message, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name, email = excluded.email, enquiry_type = excluded.enquiry_type, subject = excluded.subject, message = excluded.message, status = excluded.status"
      ).run(
        enq.id,
        enq.name,
        enq.email,
        enq.enquiryType,
        enq.subject,
        enq.message,
        enq.status,
        enq.createdAt
      );
      restoredEnquiries++;
    }
    for (const sub of snapshot.subscribers ?? []) {
      db.prepare(
        "INSERT INTO subscribers (id, email, name, preferred_language, book_interests, created_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET name = excluded.name, preferred_language = excluded.preferred_language, book_interests = excluded.book_interests"
      ).run(
        sub.id,
        sub.email,
        sub.name,
        sub.preferredLanguage,
        JSON.stringify(sub.bookInterests ?? []),
        sub.createdAt
      );
      restoredSubscribers++;
    }
    if (typeof snapshot.siteVisits === "number" && snapshot.siteVisits >= 0) {
      db.prepare(
        "INSERT INTO analytics (key, count) VALUES ('site_visits', ?) ON CONFLICT(key) DO UPDATE SET count = MAX(analytics.count, excluded.count)"
      ).run(snapshot.siteVisits);
    }
  }

  return {
    restored: {
      settings: restoredSettings,
      books: snapshot.books?.length ?? 0,
      stories: snapshot.stories?.length ?? 0,
      journey: snapshot.journey?.length ?? 0,
      reviews: snapshot.reviews?.length ?? 0,
      enquiries: restoredEnquiries,
      subscribers: restoredSubscribers,
    },
  };
}
