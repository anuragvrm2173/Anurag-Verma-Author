# Author Website — Performance Audit

**Audit Scope:** Rendering strategy (`force-dynamic` vs ISR), duplicate server queries, bundle/client JS weight, image sizes & optimization, CSS/GPU rendering, font loading, and asset hygiene.

---

## 1. Observed Performance Strengths

1. **Zero Scroll-Blocking Animations (`src/components/Reveal.tsx`):** `Reveal` renders children directly in a `<div>` without `IntersectionObserver` opacity hides or staggered 700ms delays.
2. **Lightweight CSS Ambient Lighting (`src/app/globals.css`, `src/components/Navbar.tsx`, `HomeClient.tsx`):** Sticky navbar uses solid translucent `bg-[#FFFDF9]/98` without `backdrop-blur-md` scroll repaints; Hero ambient glow uses pure CSS `radial-gradient` rather than `blur-3xl` GPU layers.
3. **Automatic `lucide-react` Tree-Shaking:** Built on Next.js `16.5.1` (Turbopack), where `lucide-react` is optimized by default (`optimizePackageImports`), compiling production routes in `878ms`.
4. **Parallel Server Queries & Single-Request Admin Login:** Pages call `Promise.all([...])` for Neon Postgres queries, and `/api/auth/login` supports `includeSnapshot: true` to open `/admin` in 1 round trip instead of 9 parallel fetches.
5. **Secondary Images Marked Lazy:** `AboutClient.tsx`, `AuthorAlbumModal.tsx` thumbnails, and `BookCoverCard.tsx` cover plates use `loading="lazy"` and `decoding="async"`.
6. **Preloaded Google Fonts (`src/app/layout.tsx`):** Uses `next/font/google` (`Cormorant Garamond`, `Plus Jakarta Sans`, `Noto Serif Devanagari`) for zero layout-shift self-hosted font serving.

---

## 2. Confirmed Performance Bottlenecks (Source Inspection & Build Output)

### A. `force-dynamic` Disables Caching Across Every Public Page + Duplicate Queries
- **Where:** `src/app/layout.tsx:19` sets `export const dynamic = "force-dynamic";` globally, and every subpage (`/`, `/about`, `/books`, `/books/[slug]`, `/stories`, `/stories/[slug]`, `/journey`, `/publisher`, `/contact`, `/sitemap.xml`) repeats `force-dynamic`.
- **Impact:**
  1. Zero Edge CDN / ISR HTML caching — every single visitor request invokes a Node.js Lambda and queries Neon Postgres dynamically.
  2. **Redundant Per-Request DB Queries:** `RootLayout` fetches `getSiteSettings()`, `getBooks()`, and `isAdminAuthenticated()`, and then child pages (`/`, `/books`, `/books/[slug]`, `/publisher`) call `getSiteSettings()` and/or `getBooks()` **again** in the same request (without React `cache()` deduplication wrapper around `db.ts` readers!).
  3. `/privacy` and `/copyright` (`src/app/privacy/page.tsx`, `copyright/page.tsx`) also execute inside `RootLayout`, forcing DB lookups even for purely static legal text.

### B. Unoptimized Full-Resolution JPEG Images (`images.unoptimized: true`)
- **Where:** `next.config.ts:3–6` (`images: { unoptimized: true }`) and raw `<img>` elements across 10 components (confirmed by `14` ESLint `@next/next/no-img-element` warnings).
- **Observed File Sizes on Disk (`public/images/`):**
  - `book-missing-chapters.jpg`: **651,548 bytes (636 KB)**
  - `author-studio.jpg` (unreferenced): **608,665 bytes (594 KB)**
  - `book-lessons-heart.jpg`: **588,731 bytes (575 KB)**
  - `book-last-goodbye.jpg` (unreferenced): **446,953 bytes (436 KB)**
  - `covers/last-goodbye-hi-front.jpg`: **237,625 bytes (232 KB)**
  - `author/author-courtyard.jpg`: **232,057 bytes (227 KB)**
  - `covers/last-goodbye-en-spread.jpg`: **230,903 bytes (225 KB)**
  - `covers/missing-chapters-hi-back.jpg`: **227,099 bytes (222 KB)**
  - `covers/missing-chapters-hi-front.jpg`: **226,877 bytes (222 KB)**
  - `covers/last-goodbye-en-front.jpg`: **207,793 bytes (203 KB)**
  - `author-portrait.jpg`: **203,413 bytes (199 KB)**
- **Impact:** Mobile visitors on `/` and `/books` download multiple 200–636 KB JPEGs instead of resized AVIF/WebP `srcset` variants (`~30–60 KB`), increasing Mobile LCP and cellular data usage. Additionally, none of the `<img>` tags specify `width` and `height` HTML attributes (relying on parent aspect containers to prevent CLS).

### C. Excess Client-Side JavaScript Bundle on Public Pages
- **Where:** Every page's top-level view (`HomeClient` `60 KB` source, `AboutClient` `22 KB`, `BookDetailClient` `20 KB`, etc.) + `AdminEditProvider` + `Navbar` + `Footer` are `"use client"` components, AND `HomeClient` statically bundles `BookInlineEditorButton` (`BookInlineModal.tsx` `16 KB`), `EditableText` (`11 KB`), and `QuoteCardModal` for **every public visitor**, even when not logged in as Admin (`isAdmin === false`).
- **Impact:** Public readers download editor modal JS chunks and all 50+ inline bilingual editing UI wrappers even though `editMode` is inactive for 99.9% of visitors.
- **Note:** `HomeClient`, `AboutClient`, `BooksClient`, and `JourneyClient` receive large `initialBooks` / `initialStories` / `initialSettings` JSON props serialized twice (once into `AdminEditProvider` in `RootLayout` and once into the page Client Component), inflating SSR HTML payload size (`/` HTML measured earlier at ~172 KB).

### D. Full-Story Payloads Sent on List Queries & Client Bundle Seed Fallback
- **Where:** `src/lib/db.ts:660` `getStories()` selects full JSON `data` (including entire story `content` paragraphs) for `/` and `/stories`, instead of projecting only metadata (`id`, `slug`, `title`, `subtitle`, `excerpt`, `category`, `language`, `readingTimeMinutes`, `publishedDate`).
- **Admin Dashboard (`AdminDashboardClient.tsx`, 81 KB source):** Monolithic single file imports all tabs together rather than code-splitting tabs dynamically (`next/dynamic`). Note: `/admin` is `noindex` and single-user, so this affects only author login initial JS parse, not readers.

### E. Remaining Modal Backdrop Filters & Unused Assets
- Modals in `AdminEditProvider.tsx` (`backdrop-blur-md`/`backdrop-blur-sm`), `AuthorAlbumModal.tsx:201` (`backdrop-blur-md`), `EditableText.tsx:77,264` (`backdrop-blur-sm`), `EditableImage.tsx:79`, `BookInlineModal.tsx:85`, `StoryInlineModal.tsx:103`, `QuoteCardModal.tsx:165` still use backdrop blur when opened.
- **Bloat / Dead Assets in Repo:** `public/images/author-studio.jpg` (594 KB), `public/images/book-last-goodbye.jpg` (436 KB), 5 unused `public/*.svg` starter files, and 10 raw JPEGs in `media/` (~2 MB).

---

## 3. Verification Classification

| Finding | Method of Verification |
|---|---|
| `npm run build` compile time (`878ms`), TS (`1512ms`), `17/17` static routes | **Confirmed by actual build run** |
| `14` `@next/next/no-img-element` warnings | **Confirmed by actual `npm run lint` run** |
| Exact file sizes of all `public/images/*` and component files | **Confirmed by filesystem inspection** |
| `force-dynamic`, duplicate `getSiteSettings`/`getBooks` calls, `BookInlineModal` client bundling | **Confirmed by source-code inspection** |
| Live Core Web Vitals (`LCP`, `INP`, `CLS`, Lighthouse score) | **Not verified** (no Lighthouse/browser run executed in this audit) |
