# Author Website — Prioritized Improvement Roadmap

This roadmap organizes verified findings from the Technical, Feature, Design, and Performance Audits into clear engineering priorities. *(Per audit scope rules, no fixes have been applied yet.)*

---

## P0 — Critical Issues (Security, Persistence Consistency & Broken/Contradictory Behavior)

1. **Remove Hardcoded Production Auth Fallbacks (`src/lib/auth.ts`):**
   - Fail closed (throw server config error or disable login) in `NODE_ENV === "production"` if `ADMIN_PASSWORD` or `SESSION_SECRET` is missing, rather than silently defaulting to `"anurag-author-2026"` / `"anurag-verma-literary-secret-key-change-in-production"`.
   - Use constant-time comparison (`crypto.timingSafeEqual` on SHA-256 hashes of inputs) inside `/api/auth/login`.
2. **Add Auth Brute-Force Protection & Form Anti-Spam (`api/auth/login`, `api/enquiries`, `api/subscribers`):**
   - Add per-IP / sliding-window rate limiting and a brief exponential delay/lockout after repeated wrong passphrases on `/api/auth/login`.
   - Add honeypot field + lightweight rate limiting on public `POST /api/enquiries` and `POST /api/subscribers`.
3. **Unify Light Sunlit UI Across Admin Studio & Modals (`AdminDashboardClient.tsx`, `AdminEditProvider.tsx`, `src/components/inline/*`, `AuthorAlbumModal.tsx`, `QuoteCardModal.tsx`):**
   - Replace remaining dark `#151515` / `#191817` / `#292725` classes inside the authenticated `/admin` workspace, bottom floating `Author Studio` bar, inline edit modals, and `AuthorAlbumModal` with the Sunlit Ivory (`#FBF7F0` / `#FFFFFF` / terracotta/indigo) palette so login→dashboard and live-edit popups feel like one cohesive product.
   - Update `src/app/opengraph-image.tsx` and `src/app/books/[slug]/opengraph-image.tsx` from dark `#151515` to match the live sunlit ivory + terracotta brand.
4. **Fix Large Upload (>4.5 MB) Reliability on Vercel (`src/app/api/upload/route.ts`):**
   - `upload/route.ts` advertises up to 25 MB audio / 10 MB images, which hits Vercel's `4.5 MB` serverless payload limit unless switched to `@vercel/blob/client` signed client uploads (`handleUpload`) or payload limits match `4 MB` explicitly.

---

## P1 — High-Priority Improvements (UX Completeness, Architecture & Real-World Utility)

5. **Add Outbound Email Notifications for Enquiries (`POST /api/enquiries` & Newsletter):**
   - Integrate Resend / SMTP so every new enquiry submitted on `/contact` immediately emails `vanuragverma2173@gmail.com` with subject/reply-to (instead of sitting silently in DB until `/admin` is checked).
   - Send an automated welcome email on newsletter signup and provide a one-click unsubscribe token link.
6. **Add Custom Error, 404 & Loading Boundaries + Modal Keyboard Accessibility:**
   - Create branded `src/app/not-found.tsx`, `src/app/error.tsx`, and route `loading.tsx` skeletons.
   - Add `Escape`-key close + basic focus restoration/trap on all modal dialogs (`AuthorAlbumModal`, `QuoteCardModal`, `EditableText`, `EditableImage`, `BookInlineModal`, `StoryInlineModal`, book excerpt & spread modals).
7. **Eliminate Redundant DB Reads & Enable ISR Caching (`React cache` + `revalidateTag`/`revalidatePath`):**
   - Remove `force-dynamic` from purely static routes (`/privacy`, `/copyright`).
   - Wrap `getSiteSettings`, `getBooks`, `getStories`, `getJourney`, `getReviews` in `React.cache(...)` for per-request deduplication between `RootLayout` and child pages, and switch read-heavy public routes to `unstable_cache` / ISR invalidated by `/api/*` admin writes (`revalidateTag`).
8. **Optimize Large Public Images (`next.config.ts`, `public/images/*`):**
   - Enable Next.js Image Optimization (remove `images: { unoptimized: true }`, configure `remotePatterns` for `*.public.blob.vercel-storage.com`) OR compress 450–650 KB assets (`book-missing-chapters.jpg`, `book-lessons-heart.jpg`, covers) into optimized WebP/AVIF + add explicit aspect/width hints, resolving all 14 `@next/next/no-img-element` warnings.
9. **Validate & Sanitize External URLs & JSON Payloads in API Routes:**
   - Validate all `/api/books`, `/api/stories`, `/api/journey`, `/api/reviews`, `/api/settings`, `/api/enquiries` payloads with `zod`, enforcing `https://` (or local `/`) prefixes on external links and strict email syntax on subscribers/enquiries.
10. **Stop Bot Inflation of Story Views (`src/app/stories/[slug]/page.tsx`):**
    - Move `incrementStoryViews(slug)` out of SSR render into a client `useEffect` session-deduplicated call (like `VisitTracker.tsx`), so bots and React refreshes stop inflating `views`.

---

## P2 — Important Improvements (Content Polish, Feature Depth & Maintainability)

11. **Complete Book Metadata & Visuals on Upcoming & Published Books:**
    - Surface `priceDisplay` (`₹419` EN / `₹399` HI) on published book cards & detail pages.
    - Replace placeholder white barcode rectangle on `public/images/covers/missing-chapters-hi-back.jpg`, supply a custom back cover for *Lessons of the Heart* (or design an English front cover variant for *The Missing Chapters*), and populate actual MP3/M4A author readings for `AudioReadingPlayer` on featured stories/books.
12. **Add Missing Standard Author Website Pages & Controls:**
    - Add `/terms` (Terms & Conditions) linked in `Footer.tsx`.
    - Wire `SiteSettings.xUrl` into `Footer`, `ContactClient`, and `AdminDashboardClient` (or remove unused field).
    - Add Media Appearances / Interviews / YouTube Video Gallery section on `/about` or `/media`.
    - Add language & genre filters on `/books` + pagination (`limit`/`offset`) on `/stories` and `/admin` enquiries/subscribers.
    - Allow **adding and deleting** Journey milestones & Reader Reviews cleanly inside `/admin` Settings tab (currently Reviews can only be edited, not added/deleted in `/admin`).
13. **Code-Split Admin Studio & Inline Editor Bundles:**
    - Lazy-load `BookInlineModal`, `StoryInlineModal`, `EditableText` dialogs, and `AdminEditProvider` studio controls via `next/dynamic` ONLY when `isAdmin === true`, reducing client JS downloaded by normal visitors.
14. **Align Local Dev & Production Environment Workflows:**
    - Add a clean `db:sync` / export-import JSON backup button inside `/admin` so SQLite local data and Neon Postgres production data can be backed up or migrated easily, and fix the `eslint@^10` vs `eslint-config-next@16.5.1` peer dependency alignment.

---

## P3 — Optional Enhancements (Future Growth & Polish)

15. **Automated Test Suite & CI:** Add Playwright smoke tests (public route rendering, bilingual switch, mobile 375px horizontal overflow check, contact & subscriber forms, admin login/edit roundtrip) + GitHub Actions CI (`lint`, `tsc`, `build`).
16. **Clean Up Repository Dead Assets & Legacy Tokens:** Remove `public/*.svg` Next starter icons, unreferenced `public/images/author-studio.jpg` (594 KB) & `public/images/book-last-goodbye.jpg` (436 KB), archive `media/` outside the git tree if unneeded, replace starter `README.md` with actual setup docs, and rename `--color-midnight`/`--color-charcoal` CSS tokens in `globals.css` to semantic `--color-canvas` / `--color-surface` names.
17. **Global Quick Search & Reader Engagement:** Add a Command/Search modal across Books + Stories + Journey, public moderated Reader Letters / Guestbook wall, or multi-page flipbook sample reader.
18. **Vercel Analytics / Google Search Console Verification:** Add Web Vitals tracking and Search Console sitemap submission once custom domain (`anuragverma.com` or preferred domain) is connected.
