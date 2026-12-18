# Author Website — Complete Inventory

**Project Name:** `anurag-verma-author` (`v0.1.0`)  
**Repository Root:** `z:\Author website`  
**Audit Date:** 2026-12-18  
**Method:** Complete source-code, configuration, filesystem, and build-output inspection (read-only audit; zero source files modified).

---

## 1. Tech Stack, Dependencies & Tooling

### Core Runtime & Frameworks (`package.json`)
| Package | Version | Role |
|---|---|---|
| `next` | `16.5.1` | Full-stack React framework (App Router, Turbopack, Route Handlers, `next/og`) |
| `react` / `react-dom` | `19.3.1` | UI rendering (Server + Client Components) |
| `tailwindcss` / `@tailwindcss/turbopack` | `4.3.3` | Utility-first styling (`@import "tailwindcss";` + `@theme inline`) |
| `@neondatabase/serverless` | `^1.2.2` | HTTP serverless Postgres client (`neon()`) for production & connected environments |
| `@vercel/blob` | `^2.9.0` | Cloud object storage (`put()`, `list()`) for uploaded images & audio |
| `lucide-react` | `^1.89.0` | Iconography |
| `node:sqlite` (Node built-in) | `engines.node: 24.x` (local `v26.13.1`) | Local SQLite fallback via `DatabaseSync` (`src/types/node-sqlite.d.ts`) |

### DevDependencies & Build Scripts
- `typescript` (`^5`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`)
- `eslint` (`^10`), `eslint-config-next` (`16.5.1`)
- Scripts (`package.json`): `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`eslint`)
- **Automated Tests:** None present (no Vitest, Jest, Playwright, or `*.test.*`/`*.spec.*` files).

---

## 2. Project Folder Structure

```text
z:\Author website\
├── .env.example                 # Template env file
├── .env.local                   # Active local secrets & cloud tokens (git-ignored)
├── .gitignore                   # Ignores node_modules, .next, .env*, /data/, .vercel, /public/uploads/*
├── AGENTS.md                    # Next.js 16 breaking-changes agent notice
├── README.md                    # Uncustomized create-next-app boilerplate README
├── eslint.config.mjs            # Flat ESLint config (core-web-vitals + typescript)
├── next.config.ts               # images.unoptimized=true + @tailwindcss/turbopack rule
├── tsconfig.json                # Strict TS config with @/* -> ./src/* alias
├── data\                        # Local SQLite database + WAL files (author.db, -shm, -wal)
├── media\                       # 10 raw source JPEGs (not served directly by Next.js)
├── public\
│   ├── images\                  # 17 public JPEGs (author portraits, emblem, book covers)
│   ├── uploads\                 # Local upload target (.gitkeep)
│   └── *.svg                    # 5 unused Next.js starter SVGs
└── src\
    ├── app\                     # App Router pages, API endpoints, metadata & icons
    ├── components\              # UI client components + components/inline/* visual editors
    ├── lib\                     # db.ts, auth.ts, seed.ts, i18n.ts, types.ts, uploads.ts
    └── types\                   # node-sqlite.d.ts
```

---

## 3. Environment Variable Names (Secret Values Omitted)

Configured in `.env.local` (and project environment):
- **Auth & URL:** `ADMIN_PASSWORD`, `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`
- **Vercel Blob:** `BLOB_READ_WRITE_TOKEN`
- **Vercel / Neon Postgres & OIDC:** `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `POSTGRES_URL`, `POSTGRES_URL_NON_POOLING`, `POSTGRES_URL_NO_SSL`, `POSTGRES_PRISMA_URL`, `POSTGRES_HOST`, `POSTGRES_DATABASE`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `PGHOST`, `PGHOST_UNPOOLED`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`, `NEON_PROJECT_ID`, `NEON_DATA_API_URL`, `NEON_AI_GATEWAY_BASE_URL`, `NEON_AI_GATEWAY_TOKEN`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, `VERCEL_OIDC_TOKEN`

---

## 4. Database Schema & Data Models (`src/lib/db.ts`, `src/lib/types.ts`)

Dual-engine persistence: **Neon Postgres** (primary when `DATABASE_URL` / `POSTGRES_URL` is available and reachable) with automatic **local SQLite fallback** (`data/author.db` or OS temp dir).

| Table | Key Columns | Stores |
|---|---|---|
| `site_settings` | `id` (`1`), `data` (JSON), `updated_at` | `SiteSettings`: bilingual author/publisher info, bio sections, literary interests, facts, URLs, SEO, copyright, `copyOverrides` |
| `books` | `id`, `slug` (UNIQUE), `status`, `featured`, `sort_order`, `data` (JSON), `created_at`, `updated_at` | `Book`: bilingual EN & HI `BookEdition` objects (covers, ISBN, dates, descriptions, notes, excerpts, store links) |
| `stories` | `id`, `slug` (UNIQUE), `language`, `category`, `is_published`, `featured`, `views`, `published_date`, `data` (JSON) | `Story`: bilingual literary pieces across 5 categories with view counter & optional `audioUrl` |
| `journey` | `id`, `sort_order`, `data` (JSON) | `JourneyMilestone`: year, bilingual phase, title, description, highlight |
| `reviews` | `id`, `data` (JSON) | `ReaderReview`: reader name, city, book ref, rating, bilingual quote |
| `enquiries` | `id`, `name`, `email`, `enquiry_type`, `subject`, `message`, `status`, `created_at` | Visitor/media/signed-copy enquiries (`unread` / `read` / `archived`) |
| `subscribers` | `id`, `email` (UNIQUE), `name`, `preferred_language`, `book_interests` (JSON array), `created_at` | Dispatch newsletter & forthcoming-book waitlist signups |
| `analytics` | `key`, `count` | `site_visits` counter (initialized at `1240`) |

---

## 5. Authentication & Authorization (`src/lib/auth.ts`, `src/app/api/auth/*`)

- **Mechanism:** Single-author passphrase checked via `POST /api/auth/login`; issues `HttpOnly`, `SameSite=Lax`, 7-day HMAC-SHA256 signed token cookie (`anurag_author_admin_session`), marked `Secure` on HTTPS requests.
- **Verification:** Timing-safe signature comparison (`crypto.timingSafeEqual`) + expiration check inside `isAdminAuthenticated()`.
- **Endpoints Protected:** All mutations on `/api/settings` (`PUT`), `/api/books` (`POST`, `DELETE`), `/api/stories` (`POST`, `DELETE`, `GET?all=true`), `/api/journey` (`POST`, `DELETE`), `/api/reviews` (`POST`, `DELETE`), `/api/enquiries` (`GET`, `PATCH`), `/api/subscribers` (`GET`), `/api/analytics` (`GET`), `/api/upload` (`GET`, `POST`).

---

## 6. Complete Route & Page Inventory (31 App Router Entries)

### A. Public & Admin Pages (12 Pages + `_not-found`)

| Route | Server Page / Client Component | Purpose | Visible Sections & Interactive Elements |
|---|---|---|---|
| `/` | `src/app/page.tsx` → `HomeClient` | Flagship bilingual landing page | 1. Sunlit Hero (eyebrow, `ANURAG VERMA`, tagline, subtitle, quote card, `Explore Books`/`Read My Stories`/`About the Author` CTAs, 3 quick metric cards, `AuthorPortraitWithAlbum`, side-by-side EN/HI edition cards)<br>2. Mood & Genre strip (5 category filter links)<br>3. About preview + `Read My Story`/`Discover My Journey` links<br>4. Featured Book (`BookCoverCard` flip front/back, EN/HI switcher, 4 spec tiles, Amazon/Flipkart/Publisher links, Sample Excerpt modal, `View Book Page`, inline `BookInlineEditorButton`)<br>5. Forthcoming Books grid (`Lessons of the Heart`, `The Missing Chapters`)<br>6. The Reading Room preview (4 story cards)<br>7. Reader Reviews (3 cards) + Newsletter Dispatch form (`NewsletterForm`)<br>8. Journey preview (6 milestone cards)<br>9. Publisher & Contact dual cards + Contact email |
| `/about` | `src/app/about/page.tsx` → `AboutClient` | Author biography & gallery | Page header; sticky-style left column (`AuthorPortraitWithAlbum` + quote); right column lead bio, 4 numbered bio articles (`About the Author`, `Writing Philosophy`, `Reader Connection & Voice`, `Published & Upcoming Works`), `+ Add Biography Subsection` (edit mode), 6 Literary Interests grid, 7 Author Profile key-value facts, 3-photo `In Frame — Author Moments` gallery, CTA buttons, direct `Connect with Anurag Verma` card |
| `/books` | `src/app/books/page.tsx` → `BooksClient` | Full book catalog | Header + status filter tabs (`All Works`, `Published`, `Coming Soon`); vertical stack of book cards with 3D `BookCoverCard`, EN/HI language badges, `BookInlineEditorButton`, `Book Details & Purchase`, Amazon/Flipkart buttons |
| `/books/[slug]` | `src/app/books/[slug]/page.tsx` → `BookDetailClient` | Individual book profile | Back link; `BookInlineEditorButton`; sticky 3D `BookCoverCard` + `View Full Jacket Spread` lightbox modal; Published/Coming Soon badge + EN/HI edition switcher; genre, title, subtitle, description, 6-cell specs grid; buy CTAs (Amazon, Flipkart, Publisher, `Request Signed Copy` → pre-filled `/contact`, `Read Sample Excerpt` modal, `Create Quote Card` canvas modal); Coming Soon waitlist `NewsletterForm`; `AudioReadingPlayer`; `Author's Note`; book-specific Reader Reviews |
| `/stories` | `src/app/stories/page.tsx` → `StoriesClient` | Online Reading Room | Header + `Write New Story` inline button (edit mode); search box; language filter pills (`All`, `English`, `Hindi`); 5 category filter pills (supports `?category=` query); 3-column story cards grid or empty-filter state |
| `/stories/[slug]` | `src/app/stories/[slug]/page.tsx` → `StoryReaderClient` | Distraction-free reading page | Back link; `StoryInlineEditorButton` (edit mode); Font size toggle (`A-`, `A`, `A+`); Paper/Dark theme toggle (`Sun`/`Moon`); article header + `AudioReadingPlayer`; full formatted text; `QuoteCardButton`, `Share on WhatsApp`, `Copy Link` (toast badge); 2 `Continue Reading` related cards. Increments `views` on server render |
| `/journey` | `src/app/journey/page.tsx` → `JourneyClient` | Chronological life & author timeline | Header; vertical timeline rail with 6 milestone cards (`10 Sept 2002` childhood in Sikanderpur through `2026` published author + upcoming works); edit-mode `+ Add Timeline Milestone` & delete buttons; bottom CTAs to `/books` & `/stories` |
| `/publisher` | `src/app/publisher/page.tsx` → `PublisherClient` | Imprint & publication partners | Header; main publisher profile card (logo/upload placeholder, description, city, email, official website link); 2 dedicated partner cards (`Pothi.com` for EN, `Notion Press` for HI); 3-card `Titles Under This Imprint` catalog |
| `/contact` | `src/app/contact/page.tsx` → `ContactClient` | Reader, media & book enquiries | Header; 6-category enquiry form (`book`, `signed_copy`, `speaking`, `collaboration`, `publisher_media`, `reader`) with URL prefill (`?type=&book=`), submission state; `Direct Channels` panel (Author Desk email, Publisher Media email, Instagram, YouTube, Goodreads, Amazon Author Page, edit-mode social URL editors) |
| `/privacy` | `src/app/privacy/page.tsx` → `LegalClient` | Privacy policy | Bilingual 3-paragraph privacy notice covering forms, dispatch newsletter, and cookies |
| `/copyright` | `src/app/copyright/page.tsx` → `LegalClient` | Copyright & literary rights | Bilingual 3-paragraph intellectual property & rights permissions notice |
| `/admin` | `src/app/admin/page.tsx` → `AdminDashboardClient` | Private studio dashboard | **Unauthenticated:** Passphrase login card.<br>**Authenticated:** Top bar (`Edit Live Website Visually`, `Sign Out`), 6 tabs (`Overview` with 5 metrics & quick actions; `Books & Links` full bilingual CRUD; `Reading Room` story CRUD + live minutes estimation; `Images & Covers` upload + media grid + copy/set shortcuts; `Bio, Publisher & SEO` settings + Journey quick editor + Reviews quick editor; `Messages` enquiry status workflow + subscriber/waitlist table) |

### B. API Endpoints (12 Route Handlers)

- Auth: `POST /api/auth/login` (supports `includeSnapshot: true`), `POST /api/auth/logout`, `GET /api/auth/session`
- Content: `GET/PUT /api/settings`, `GET/POST/DELETE /api/books`, `GET/POST/DELETE /api/stories`, `GET/POST/DELETE /api/journey`, `GET/POST/DELETE /api/reviews`
- Engagement & Media: `GET/POST/PATCH /api/enquiries`, `GET/POST /api/subscribers`, `GET/POST /api/analytics`, `GET/POST /api/upload`

### C. Global Layout, Modals & Inline Architecture

- **Global Shell (`src/app/layout.tsx`):** Loads Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `Noto Serif Devanagari`), wraps app in `LocaleProvider` + `AdminEditProvider`, mounts `VisitTracker`, sticky `Navbar`, `<main>`, and `Footer`.
- **Global Popups / Floating UI:**
  - `AdminEditProvider`: floating toast, bottom `Author Studio` bar (`Edit This Page` toggle, `EN/हिं`, `Dashboard`, `Sign Out`), and Passphrase Login Modal.
  - `AuthorAlbumModal`: hover mini-photo stack (`4` photos) + full lightbox gallery (`prev`/`next`/thumbnails).
  - `QuoteCardModal`: client-side `HTMLCanvasElement` (`1080×1350`) poster generator (`Warm Ivory` & `Midnight Gold` themes) with PNG download & WhatsApp share.
  - `EditableText` (`EditableBilingual`, `EditableCopy`, `EditableText`), `EditableImage`, `BookInlineModal`, `StoryInlineModal`: inline popup editors active only when Visual Edit Mode is ON.

---

## 7. Static Assets & Media Inventory

- **App Icons (`src/app/`):** `favicon.ico` (13 KB), `icon.png` (34 KB), `apple-icon.png` (30 KB) generated from the `AV` quill crest emblem.
- **Public Images (`public/images/`):**
  - **Referenced (15 files):** `av-emblem.jpg`, `author-portrait.jpg`, `author/author-reading.jpg`, `author/author-side.jpg`, `author/author-courtyard.jpg`, `book-lessons-heart.jpg`, `book-missing-chapters.jpg`, plus 8 files under `covers/` (`last-goodbye-{en,hi}-{front,back,spread}.jpg` and `missing-chapters-hi-{front,back}.jpg`).
  - **Unreferenced in source (7 files):** `public/images/author-studio.jpg` (608 KB), `public/images/book-last-goodbye.jpg` (446 KB), and 5 Next.js starter SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
- **Raw Media Archive (`media/`):** 10 original JPEG assets (~2 MB total) stored outside `public/` and not served on web routes.

---

## 8. SEO, Metadata & Hosting Configuration

- **Metadata (`src/app/layout.tsx`, `page.tsx`, `[slug]/page.tsx`):** Dynamic title templates (`%s | Anurag Verma`), keywords, OpenGraph tags, dynamic OG image generators (`/opengraph-image`, `/books/[slug]/opengraph-image`). Note: `/admin` sets `robots: { index: false, follow: false }`.
- **Crawl (`src/app/robots.ts`, `src/app/sitemap.ts`):** Blocks `/admin` and `/api/`; dynamically generates sitemap entries for 9 static pages + all database books + published stories.
- **Hosting:** Vercel production project linked (`engines.node: 24.x`), Vercel Blob connected (`anurag-author-media`), Neon Postgres connected (`iad1`).
