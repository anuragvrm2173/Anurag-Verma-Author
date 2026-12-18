# Author Website — Final Audit Summary

**Project:** `anurag-verma-author` (Anurag Verma Official Bilingual Author Website)  
**Framework:** Next.js `16.5.1` (App Router / Turbopack), React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3`  
**Storage:** Neon Serverless Postgres (`@neondatabase/serverless`) + local SQLite fallback (`node:sqlite`) + Vercel Blob (`@vercel/blob`)

---

## 1. Overall Project Condition

The website is a **solid, functioning, feature-rich bilingual (English & Hindi) full-stack author platform** that compiles and builds cleanly (`npx tsc --noEmit`: 0 errors, `npm run lint`: 0 errors, `npm run build`: exit 0). All core public pages, book & story dynamic routes, contact/newsletter capture, and the CMS admin + live visual editor architecture are wired end-to-end.

Its primary remaining gaps sit in **four areas**:
1. **UI Consistency Gap:** Public pages use the bright Sunlit Ivory (`#FBF7F0`) + colourful literary palette, whereas the authenticated `/admin` studio, inline edit modals, album lightbox, quote-card dialog, and OG share images still use the older dark `#151515` theme.
2. **Production Security & Anti-Spam Hardening:** Hardcoded dev passphrase/secret fallbacks in `auth.ts`, lack of login rate-limiting, unvalidated URLs/inputs on some API routes, and no anti-spam/email notification on `/contact` & newsletter signups.
3. **Performance Caching & Image Optimization:** Every route is marked `force-dynamic` with redundant `getSiteSettings()`/`getBooks()` calls across `RootLayout` and child pages, `images.unoptimized` is `true`, and multiple 200–636 KB cover JPEGs lack WebP/AVIF resizing; inline editor JS bundles load for non-admin visitors.
4. **Missing Standard Utility Pages & Live Browser Verification:** Missing `/terms`, custom `not-found.tsx`, `loading.tsx`/`error.tsx` boundaries, modal `Escape`/focus trapping, Media/Press section, and automated tests. *(Note: this audit relied on source-code inspection and local CLI static checks; live interactive headless browser rendering was not executed during this audit pass.)*

---

## 2. Quantitative Audit Snapshot

| Metric | Count / Result |
|---|---|
| **Total Built Next.js App Router Entries (`next build`)** | **31 routes** (12 pages + `_not-found` + 12 API routes + 6 metadata/icon routes) |
| **Public Pages** | 11 (`/`, `/about`, `/books`, `/books/[slug]`, `/stories`, `/stories/[slug]`, `/journey`, `/publisher`, `/contact`, `/privacy`, `/copyright`) |
| **Admin Pages** | 1 (`/admin`) |
| **API Endpoints** | 12 (`auth/login`, `auth/logout`, `auth/session`, `settings`, `books`, `stories`, `journey`, `reviews`, `enquiries`, `subscribers`, `analytics`, `upload`) |
| **Database Tables** | 8 (`site_settings`, `books`, `stories`, `journey`, `reviews`, `enquiries`, `subscribers`, `analytics`) |
| **Seeded Catalog Content** | 3 Books (1 published EN+HI, 2 forthcoming), 11 Stories/Writings (EN & HI), 6 Journey milestones, 3 Reader reviews |
| **Feature Audit (54 checked items)** | **35** Working · **13** Incomplete · **0** Broken runtime blockers (dark theme mismatch noted) · **6** Missing |
| **TypeScript (`npx tsc --noEmit`)** | **0 errors** |
| **ESLint (`npm run lint`)** | **0 errors**, 14 `@next/next/no-img-element` warnings |
| **Production Build (`npm run build`)** | **Passed cleanly** (`878ms` compile, `17/17` static items) |
| **Automated Test Files** | **0** |

---

## 3. Summary of Feature Status

### Working End-to-End (Verified in Source & Build)
- Complete bilingual EN/HI toggle with cookie persistence across navbar, pages, books, stories, and legal pages.
- Sunlit Hero banner with author photo album (`AuthorAlbumModal` 4 photos), side-by-side EN & HI editions showcase, category explorer strip, About bio sections, Featured + Upcoming books, Reading Room filtering/search, Reader Reviews, Newsletter/Waitlist capture, Journey timeline, Publisher details (`Pothi.com` & `Notion Press`), Contact enquiry capture, 3D book flip cards, Sample Excerpt modal, Canvas Quote Card PNG generator, and password-protected `/admin` + inline visual editing backed by Neon Postgres + Vercel Blob.

### Incomplete Features
- Upcoming book visuals/data (*Lessons of the Heart* lacks back cover art; *The Missing Chapters* shares Hindi covers across EN & HI and has a blank white barcode placeholder box on its Hindi back cover; `priceDisplay` is stored but hidden).
- `AudioReadingPlayer` UI & upload logic work, **but zero books/stories currently contain audio files** (`audioUrl` unset).
- `SiteSettings.xUrl` exists in schema/seed but is unused in UI.
- Story search/filters exist on `/stories` only (no `/books` genre/language filter, no sitewide search).
- Dark/light reader toggle exists only on `/stories/[slug]` (`paperMode`), while authenticated `/admin` studio, modals, and OG social cards remain dark-themed (`#151515`).
- `/admin` lacks Add/Delete UI controls for Reader Reviews and lacks delete controls for Journey milestones inside the Settings tab; no outbound email alert when enquiries arrive.
- Modal dialogs lack `Escape` key closing & keyboard focus trapping; story view counter increments on bots/refreshes.

### Missing Features
- `/terms` (Terms & Conditions page)
- Custom branded `not-found.tsx` (404), `error.tsx`, and `loading.tsx` skeletons
- Media Appearances / Interviews / YouTube Video showcase or Press Kit
- Public reader comments / moderated guestbook
- Transactional email notifications + anti-spam protection on forms + login rate-limiting
- Automated unit or E2E test suite

---

## 4. Main Design & Technical Problems

1. **Design:** Visual polarity clash between sunlit ivory public UI vs. dark `#151515` authenticated Admin Studio, inline modals, and dark OG preview images; inverted CSS custom-property names (`--color-midnight` = cream); hidden `priceDisplay` & white barcode placeholder on Book 3 back cover.
2. **Technical & Security:** Hardcoded fallback `ADMIN_PASSWORD`/`SESSION_SECRET` in `auth.ts` if env vars missing; no login brute-force rate limit or timing-safe password check; unvalidated external URLs (`javascript:` risk); serverless 4.5 MB limit conflicts with 10–25 MB upload caps in `/api/upload`; no Zod runtime schema validation on API writes; local SQLite vs. production Neon Postgres drift if local DNS blocks Neon.
3. **Performance:** `force-dynamic` on `RootLayout` disables CDN caching and duplicates `getSiteSettings`/`getBooks` queries per request; `images: { unoptimized: true }` serves 200–636 KB raw JPEGs; inline editor components bloat client JS for non-admin visitors; unused starter SVGs and raw `author-studio.jpg` (594 KB) / `book-last-goodbye.jpg` (436 KB) remain in `public/`.

---

## 5. Recommended Next Steps (Immediate Priority)

1. **Secure Auth & Public Endpoints (P0):** Remove hardcoded password/secret fallbacks in production, add login rate limiting + honeypot/rate limits on `/api/enquiries` and `/api/subscribers`, and add `zod` URL/body validation.
2. **Unify Light Theme Across `/admin`, Modals & OG Cards (P0):** Restyle the authenticated dashboard, inline modals, `AuthorAlbumModal`, and `opengraph-image.tsx` routes to match Sunlit Ivory.
3. **Connect Email Alerts + Caching + Image Optimization (P1):** Add Resend email notifications on new enquiries, wrap DB queries in `React.cache` + `unstable_cache` with `revalidateTag`, enable Next Image optimization (`next/image`) or compressed WebP covers, and add custom `not-found.tsx` / `error.tsx` / modal `Escape` support.
4. **Content & UX Polish (P2):** Add `/terms`, Media/Video section, record/upload real audio readings, add clean back cover / clean barcode fix on *The Missing Chapters* & *Lessons of the Heart*, and add Playwright smoke tests covering desktop & 375px mobile views.
