# Author Website — Technical & Architecture Audit

**Audit Scope:** Full-stack Next.js App Router architecture, TypeScript/ESLint/build checks, API endpoints, Postgres + SQLite dual persistence, authentication security, third-party integrations, and SEO configuration.

---

## 1. Static Checks & Build Verification (Executed in Audit)

| Check | Command | Outcome | Notes |
|---|---|---|---|
| **ESLint** | `npm run lint` | **Passed (0 errors, 14 warnings)** | All 14 warnings are `@next/next/no-img-element` across 10 components (due to raw `<img>` usage with `images.unoptimized: true`). |
| **TypeScript** | `npx tsc --noEmit` | **Passed (0 errors)** | `strict: true` across full `src/` tree. |
| **Production Build** | `npm run build` | **Passed (exit 0)** | Next.js `16.5.1` (Turbopack): compiled in `878ms`, TS checked in `1512ms`, generated `17/17` static prerender/asset entries, **0 Turbopack tracing warnings**. |
| **Unit / E2E Tests** | N/A | **None configured** | Zero test suites (`jest`, `vitest`, `playwright`) in project. |

---

## 2. Backend Architecture & Database Audit (`src/lib/db.ts`)

### How Data Persistence Works
- `src/lib/db.ts` (`1,100+ lines`) implements an async persistence facade supporting:
  1. **Neon Serverless Postgres (`@neondatabase/serverless`)** via HTTP (`neon(url)`) when `DATABASE_URL` or `POSTGRES_URL` is configured.
  2. **Local SQLite (`node:sqlite` `DatabaseSync`)** fallback when Postgres env vars are absent **or** when `!process.env.VERCEL` and `ensurePgInitialized()` throws (e.g., local ISP DNS refusal for `*.aws.neon.tech`).

### Confirmed Technical Issues & Risks (Source Inspection)
1. **Local vs. Production Environment Divergence (`src/lib/db.ts`):**
   - Earlier in environment diagnostics, the local machine's ISP DNS returned `RCODE_REFUSED` for Neon's endpoint (`ep-fancy-frog-avllkhie-pooler.c-11.us-east-1.aws.neon.tech`), causing local `npm run dev` to fall back to `data/author.db` while Vercel Production writes to Neon Postgres.
   - **Impact:** Edits made locally in `data/author.db` do **not** sync to Vercel Postgres (and vice-versa), which can confuse content editing across environments.
2. **Cold-Start Sequential Schema DDL (`src/lib/db.ts:49–226`):**
   - `ensurePgInitialized()` executes 8 sequential `CREATE TABLE IF NOT EXISTS` statements plus 5 `SELECT COUNT(*)` checks and sequential `INSERT` loops on cold start of each new serverless instance (guarded per warm instance via `globalThis.__pgInitPromise`).
   - While fast on warm instances, cold starts across multiple concurrent Lambdas incur ~13+ sequential Neon HTTP round trips.
3. **Unbounded Table Reads (`getBooks`, `getStories`, `getEnquiries`, `getSubscribers`):**
   - Queries run `SELECT *` / `SELECT data FROM ...` with no pagination or column projection (`getStories` fetches full `content` body of all stories even on Home/Admin lists!).
4. **Raw `SELECT` vs Schema Drift / Migrations:**
   - No formal migration runner (Prisma/Drizzle). Postgres schema uses `TEXT` columns holding JSON blobs (`data`) for `site_settings`, `books`, `stories`, `journey`, `reviews`. Updating nested fields inside JSON later requires re-writing the entire JSON object and makes SQL-level filtering/indexing harder.
5. **Story View Inflation on Server Render (`src/app/stories/[slug]/page.tsx:31`):**
   - `await incrementStoryViews(slug)` runs unconditionally on SSR page render—every page refresh, Next.js RSC prefetch, or search-engine bot crawl increments `views`. (Whereas site visits in `VisitTracker.tsx` use `sessionStorage` deduplication.)

---

## 3. Authentication & Security Audit (`src/lib/auth.ts`, `src/app/api/**`)

### Security Findings (Source Code Inspection)

| Area | Severity | Finding & Exact Location |
|---|---|---|
| **Hardcoded Default Passphrase & Secret Fallback** | **P1 — High** | `src/lib/auth.ts:9,14`: `SESSION_SECRET` falls back to `"anurag-verma-literary-secret-key-change-in-production"` and `ADMIN_PASSWORD` falls back to `"anurag-author-2026"` if env vars are unset. Safe on Vercel where both env vars are configured, but a severe exposure if deployed elsewhere without env config. |
| **No Brute-Force Rate Limiting / Non-Constant-Time Password Check** | **P1 — High** | `src/app/api/auth/login/route.ts:26–32`: Uses direct `raw !== expected` string comparison (not `crypto.timingSafeEqual`) and has zero IP/attempt rate limiting, lockout, or delay on repeated `401` attempts. |
| **Unprotected Public Form Flood Risk** | **P1 — High** | `POST /api/enquiries` and `POST /api/subscribers` lack rate limiting, honeypot fields, or CAPTCHA, allowing automated spam submissions to fill Neon Postgres storage. |
| **Arbitrary URL Acceptance (`javascript:` / Unvalidated Strings)** | **P2 — Medium** | `POST /api/books`, `PUT /api/settings`, `EditableImage`, `AdminDashboardClient`: External URLs (`amazonUrl`, `flipkartUrl`, `publisherUrl`, `instagramUrl`, cover URLs) are accepted without `https://` protocol validation—a compromised or mistaken input could inject `javascript:` URLs into `<a href>`. |
| **Inline Data-URL Image Fallback in Upload Route** | **P2 — Medium** | `src/app/api/upload/route.ts:96–112`: If `BLOB_READ_WRITE_TOKEN` is missing and disk write fails, small images fall back to base64 `data:` strings saved inside JSON `SiteSettings`/`Book` rows, bloating Postgres row payloads. |
| **File Upload Body Limit on Vercel** | **P2 — Medium** | `src/app/api/upload/route.ts:44` allows up to `25MB` audio & `10MB` images via serverless `request.formData()`. Standard Vercel Serverless Functions reject request bodies > `4.5 MB` with `413 Payload Too Large` before the handler even runs unless direct client-to-Blob upload tokens (`@vercel/blob/client`) are used. |
| **Admin Cookie Scope & Logout** | **Pass** | `ADMIN_COOKIE_NAME` is `HttpOnly`, `SameSite=Lax`, `Secure` on HTTPS, signed with HMAC-SHA256 + `crypto.timingSafeEqual`. No XSS sinks (`dangerouslySetInnerHTML`, `eval`, `innerHTML`) exist in `src/`. |

---

## 4. API Routes & Client Sync Audit

- **All 12 API routes** properly enforce `await isAdminAuthenticated()` (`401 Unauthorized`) before returning private data (`enquiries`, `subscribers`, `analytics`, `upload GET`, `stories?all=true`) or executing writes.
- **Validation Gaps:**
  - `POST /api/journey` and `POST /api/reviews` pass `await request.json()` straight into `saveJourneyMilestone` / `saveReview` without checking required fields (`year`, `title`, `quote`).
  - `PUT /api/settings` performs no schema validation (e.g., Zod) before overwriting `site_settings` row `1`.
  - `PATCH /api/enquiries` checks truthiness of `body.status` (`unread` | `read` | `archived` not validated at runtime).
  - `POST /api/subscribers` checks only `email.includes("@")` (`a@b` passes without TLD).
- **Save Feedback Consistency:** `AdminDashboardClient` mutates state locally from saved API payloads + triggers `startTransition(() => router.refresh())`. However, `handleSaveJourneyItem`, `handleSaveReviewItem`, and `handleEnquiryStatus` do not show error toasts if `!res.ok`, and `handleSaveReviewItem` omits `res.status === 401` expiry redirect (unlike `AdminEditProvider`).

---

## 5. Third-Party Integrations & Metadata Audit

- **Neon Postgres (`@neondatabase/serverless`):** Active in Vercel Production; HTTP transport (`neon()`).
- **Vercel Blob (`@vercel/blob`):** Active via `BLOB_READ_WRITE_TOKEN` (`anurag-author-media` public store); clean helper `src/lib/uploads.ts` uses `/*turbopackIgnore: true*/` on `fs` calls to avoid serverless bundle bloat.
- **Google Fonts (`next/font/google`):** `Cormorant_Garamond`, `Plus_Jakarta_Sans`, `Noto_Serif_Devanagari` configured in `RootLayout`.
- **Outbound Email / Notifications:** **None configured** (no Resend, Nodemailer, SendGrid, or webhook for contact messages or newsletter dispatch).
- **Analytics / Search Console:** Custom hit counter (`VisitTracker` → `/api/analytics`) only; no Vercel Analytics, Speed Insights, or Google Analytics.
- **SEO Config (`robots.ts`, `sitemap.ts`, `opengraph-image.tsx`):**
  - `robots.ts` and `sitemap.ts` fall back to `https://anuragverma.com` if `NEXT_PUBLIC_SITE_URL` is absent. In Vercel Production env vars, `NEXT_PUBLIC_SITE_URL` must match the live domain (`anurag-verma-author.vercel.app` or custom domain) so canonical/sitemap links stay accurate.
  - `eslint` (`^10`) vs `eslint-config-next@16.5.1` produces peer-dependency override warnings during `npm install`.
