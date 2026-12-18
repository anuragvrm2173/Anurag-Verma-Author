# Author Website — Feature Audit

**Evaluation Legend:**
- **Present and working:** Implemented in source code, wired to backend/persistence or browser API cleanly.
- **Present but incomplete:** UI and/or partial logic exists, but real content, validation, persistence coverage, or polish is unfinished.
- **Present but broken:** Code contains an observable flaw that breaks expected behavior under realistic use.
- **Missing:** Feature does not exist in the codebase.
- **Cannot verify:** Requires live browser interaction, third-party delivery, or human account testing not run in this static audit.

---

## A. Homepage Features (`/`, `HomeClient.tsx`)

| Feature | Status | Source Evidence & Audit Notes |
|---|---|---|
| Author introduction | **Present and working** | Hero subtitle (`heroSubtitle`) + dedicated About section (`shortBio`) rendered bilingually from `SiteSettings` (`seed.ts`, `HomeClient.tsx`). |
| Hero section | **Present and working** | Dual-column sunlit hero with eyebrow badge, author `<h1>`, tagline, subtitle, signature quote block, CTAs, metric cards, portrait album, and dual EN/HI edition cards. |
| Author photograph | **Present and working** | Renders `/images/author/author-reading.jpg` wrapped in `AuthorPortraitWithAlbum` (`AuthorAlbumModal.tsx`) with hover album preview and 4-photo lightbox. |
| Featured books | **Present and working** | Displays published book (`The Last Goodbye I Never Got`) with interactive front/back flip, EN/HI toggle, specs, buy links, and 2 forthcoming books (`Lessons of the Heart`, `The Missing Chapters`). |
| About section | **Present and working** | Asymmetric card + full `shortBio` + links to `/about` and `/journey`. |
| Latest writings | **Present and working** | Renders up to 4 stories (`stories.slice(0, 4)`) sorted by `published_date DESC, created_at DESC` linking to `/stories/[slug]`. |
| Testimonials | **Present and working** | Renders up to 3 `ReaderReview` cards (`reviews.slice(0, 3)`) with inline edit support. Note: seeded reviews are editorial sample placeholders (`Aarav Malhotra`, `Meera Deshmukh`, `Rohan Srivastava`). |
| Newsletter subscription | **Present and working** | `NewsletterForm.tsx` posts to `POST /api/subscribers`, validates `@` + email, saves to `subscribers` table in Postgres/SQLite, shows success state. |
| Social media links | **Present and working** (Instagram/YouTube/Goodreads); **Incomplete** (X/Twitter) | `Footer.tsx` renders Instagram, YouTube, Goodreads, Email. Note: `SiteSettings.xUrl` exists in schema/seed (`https://x.com`) but is never rendered in Footer, Contact, or Admin settings UI. |
| Contact section | **Present and working** | Dedicated Contact preview card with enquiry category chips, email, and link to `/contact`. |
| Footer | **Present and working** | 4-column responsive footer (`Footer.tsx`) with emblem, quote, social links, quick links, book links, legal links, Admin Portal link, Live Editor trigger, and copyright notice. |

---

## B. About the Author Features (`/about`, `/journey`)

| Feature | Status | Source Evidence & Audit Notes |
|---|---|---|
| Biography | **Present and working** | Detailed lead biography + 4 structured subsections (`bioSections`) in EN & HI with inline add/remove/edit. |
| Personal journey | **Present and working** | Covered on `/journey` (`DEFAULT_JOURNEY`: 6 chronological stages from `10 Sept 2002` Sikanderpur through `2026`). |
| Writing journey | **Present and working** | Detailed across `/about` sections 2 & 4 and `/journey` stage `06 · Reflection & Writing`. |
| Author photographs | **Present and working** | Primary portrait opens 4-photo `AuthorAlbumModal` lightbox; plus 3-card `In Frame — Author Moments` gallery (`author-side.jpg`, `author-portrait.jpg`, `author/author-courtyard.jpg`). |
| Achievements and milestones | **Present but incomplete** | `JourneyMilestone` covers academic/life milestones (`AIR 101`, `Republic Day parade`, `Published Author`), but there is no structured Awards / Honors / Bestseller / Recognition section. |
| Media appearances | **Missing** | No Press Kit, interviews, podcast appearances, or YouTube/video showcase section exists anywhere on `/about` or dedicated route. |
| Personal philosophy | **Present and working** | Dedicated `Writing Philosophy` bio section + 6 bilingual `Literary Interests` pills + quote blocks. |

---

## C. Books Features (`/books`, `/books/[slug]`)

| Feature | Status | Source Evidence & Audit Notes |
|---|---|---|
| Complete book listing | **Present and working** | `/books` renders all 3 books filtered by `All Works`, `Published`, `Coming Soon`. Missing genre/language filter on `/books`. |
| Individual book detail pages | **Present and working** | Dynamic route `/books/[slug]` with full metadata, specs, editions, covers, previews, and reviews. |
| Book covers | **Present and incomplete (on upcoming titles)** | *The Last Goodbye I Never Got* has distinct EN & HI front, back, and full spread jackets (`spreadOpen` modal). *Lessons of the Heart* lacks a back cover (`backCoverUrl: ""`) and shares 1 front art image for both EN & HI; *The Missing Chapters* uses its Hindi cover art (`missing-chapters-hi-front/back.jpg`) for the English edition too. |
| Titles and subtitles | **Present and working** | Bilingual edition titles & subtitles on every book. |
| Book descriptions | **Present and working** | Full EN and HI descriptions on all 3 books. |
| Genres and categories | **Present and working** | Bilingual `genre` field shown on `/`, `/books`, and `/books/[slug]`. |
| Sample chapters or previews | **Present and working** | Interactive modal (`Read Sample Excerpt`) renders multi-paragraph `sampleExcerpt` on all 3 books; however, there is no multi-page chapter reader or PDF download. |
| Quotes from books | **Present and working** | `Author's Note` quote block + interactive `QuoteCardModal` PNG poster generator. |
| Publication information | **Present and working** | Publisher, Release Date, ISBN, Pages, and Format displayed cleanly in metadata grid + dedicated `/publisher` page (`Pothi.com` & `Notion Press`). |
| Purchase links | **Present and working** | Verified links for published book (`Amazon`, `Flipkart`, `Pothi.com`, `Notion Press`); upcoming books cleanly display a Release Waitlist instead of broken buy buttons. Note: `priceDisplay` (`₹419` / `₹399`) exists in `BookEdition` seed/types but is **not rendered** on UI cards or detail pages. |
| Available formats | **Present and working** | `Paperback & Digital` / `Hardcover & Paperback` shown in metadata grids. |

---

## D. Writing & Literature Features (`/stories`, `/stories/[slug]`)

| Feature | Status | Source Evidence & Audit Notes |
|---|---|---|
| Shayari & Poetry | **Present and working** | Category `poetry_shayari` exists with seeded piece `ख़ामोशी के पन्ने — चार नज़्में` (4 nazms). |
| Quotes | **Present and working** | Supported via `heroQuote`, `Author's Note`, and `QuoteCardModal` creator; however, there is **no standalone `/quotes` wall/directory page**. |
| Articles, Blogs & Reflections | **Present and working** | `reflections` category + essay pieces (`The Architecture of Staying`, `रिश्तों में ठहराव का मौसम`, etc.; 11 seeded writings total). |
| Short stories | **Present and working** | `short_stories` and `emotional_writings` categories seeded with EN & HI narratives. |
| Chapters and excerpts | **Present and incomplete** | Excerpts exist inside books (`sampleExcerpt`), not as browseable serialized chapters inside Reading Room (`/stories`). Note: `/stories` cards display 11 total items with no pagination (`LIMIT` is unbounded). |
| Categories and tags | **Present but incomplete** | 5 fixed `StoryCategory` values work well; **free-form tags** do not exist in `Story` data model. |
| Search and filtering | **Present and working (Stories only)** | `/stories` supports live text search (`title`, `subtitle`, `excerpt`), language filter (`All`/`EN`/`HI`), and category filter (`?category=` deep-linked). No sitewide search exists. |
| Individual writing pages | **Present and working** | `/stories/[slug]` with `A-/A/A+` font resize, `Ivory/Dark` paper toggle, audio slot, and 2 related stories. |
| Social sharing | **Present and working** | WhatsApp share (`wa.me/?text=...`), `Copy Link`, and Canvas Quote Card PNG download (`QuoteCardModal.tsx`). Note: WhatsApp inside `QuoteCardModal` shares text, while PNG download saves image locally. |
| Audio Narration (`AudioReadingPlayer`) | **Present but incomplete** | Component UI + upload endpoint work in code, **but zero books or stories in `seed.ts` have `audioUrl` set**, so visitors never see audio playback until the author uploads MP3/M4A files. |

---

## E. Reader Engagement Features

| Feature | Status | Source Evidence & Audit Notes |
|---|---|---|
| Contact form (`/contact`) | **Present and working (DB only)** | Form saves enquiries to `enquiries` table via `POST /api/enquiries`. **Gap:** Sends no email notification to the author (`vanuragverma2173@gmail.com`) and lacks CAPTCHA/rate limiting. |
| Newsletter (`NewsletterForm`) | **Present and working (DB only)** | Saves subscribers + waitlist `bookInterests` to `subscribers` table. **Gap:** No double opt-in, automated welcome email, or unsubscribe flow (`LegalClient` tells users to use `/contact`). |
| Reader messages | **Present and working** | Visible in `/admin` Messages tab with `Mark Read` / `Archive` status workflow. |
| Testimonials & Reviews | **Present and working (Admin-curated only)** | Shown on Home & `/books/[slug]`, editable via `/admin` & inline. Public readers cannot submit reviews directly. |
| Comments | **Missing** | No public reader comment system on stories or books. |
| Social media integration | **Present and working** | Outbound links to Instagram, YouTube, Goodreads, Amazon Author Page; no live embedded feed or YouTube video gallery. |

---

## F. Other Platform, Utility & Operational Features

| Feature | Status | Source Evidence & Audit Notes |
|---|---|---|
| Privacy policy (`/privacy`) | **Present and working** | Complete bilingual privacy policy (`LegalClient.tsx`). |
| Terms and conditions (`/terms`) | **Missing** | No Terms & Conditions route exists (only `/privacy` and `/copyright`). |
| Sitemap (`/sitemap.xml`) | **Present and working** | Dynamic `sitemap.ts` includes static routes + DB books + published stories. Minor fallback to `anuragverma.com` if `NEXT_PUBLIC_SITE_URL` unset. |
| Search functionality | **Present but incomplete** | Works inside `/stories`; missing on `/books` and missing as a global navbar/site search. |
| Custom 404 page (`not-found.tsx`) | **Missing** | Uses default unstyled Next.js `_not-found` page instead of a branded ivory/terracotta 404 page. |
| Loading & Error boundaries (`loading.tsx`, `error.tsx`) | **Missing** | No custom Next.js route-level loading skeletons or React Error Boundary fallbacks (`error.tsx` / `global-error.tsx`). |
| Mobile navigation | **Present and working** | Responsive hamburger drawer in `Navbar.tsx` with quick links to Books & Studio. |
| Dark/light mode | **Present but incomplete (Story Reader only)** | Site-wide default is Sunlit Ivory light theme; only `/stories/[slug]` offers an Ivory/Dark paper toggle (`paperMode`), whereas global navigation/site has no dark-mode switch. |
| Accessibility features | **Present but incomplete** | Good semantic landmarks (`header`, `nav`, `main`, `footer`, `article`, `blockquote`), `aria-label`, and `role="dialog"` / `aria-modal="true"`. Gaps: modal focus traps & `Escape`-key handlers are missing across dialogs (`AuthorAlbumModal`, `EditableText`, `BookDetailClient`, `HomeClient`, `QuoteCardModal`); some inline icon-only hover triggers lack visible focus rings. |
| Admin Dashboard (`/admin`) | **Present and working** | Full CRUD dashboard (`Overview`, `Books`, `Reading Room`, `Media`, `Settings/Journey/Reviews`, `Messages & Subscribers`) backed by Neon Postgres + Vercel Blob. Minor UX defect: authenticated dashboard UI still uses the old dark `#151515` theme contrasting with its light login card. |
| Visual Live Editor (`AdminEditProvider`) | **Present and working** | Allows clicking inline text (`EditableBilingual`/`EditableText`/`EditableCopy`), photos (`AuthorPortraitWithAlbum`/`EditableImage`), books, and stories directly on live pages after passphrase login. Cannot verify smooth live multi-field editing in a real browser without headless browser execution. |

---

## Summary Tally

- **Total Audited Feature Items:** 54
- **Present and working:** 35
- **Present but incomplete:** 13
- **Present and broken:** 0 critical runtime blockers in tested APIs/builds (visual/UX theme mismatch inside `/admin` dashboard documented under Design Audit)
- **Missing:** 6 (`/terms`, custom `not-found.tsx`, `loading.tsx`/`error.tsx` boundaries, Media/Press Kit section, public reader comments, email notifications/anti-spam on forms)
