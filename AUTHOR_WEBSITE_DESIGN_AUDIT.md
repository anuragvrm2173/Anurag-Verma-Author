# Author Website — Design & UX Audit

**Audit Scope:** Visual identity, typography, palette consistency, spacing, responsiveness, imagery, interactions, and accessibility across all 12 routes and modals.

---

## 1. Visual Identity & Brand Polarity Split (Key UX Finding)

The public website underwent a major aesthetic shift from an earlier **Midnight Gold (`#151515` / `#D4C5A5`)** dark theme to a **Sunlit Editorial (`#FBF7F0` / `#C2592B` / `#2B4C7E` / `#2E6F5E` / `#9E3B52`)** light-and-colourful literary theme. **Source inspection confirms this transition is complete on all public reader routes, but incomplete across administrative, modal, and OG preview surfaces:**

| Surface Area | Current Theme | Alignment Status |
|---|---|---|
| Public Pages (`/`, `/about`, `/books`, `/books/[slug]`, `/stories`, `/stories/[slug]`, `/journey`, `/publisher`, `/contact`, `/privacy`, `/copyright`) | Warm Sunlit Ivory (`#FBF7F0`), Cream (`#F4ECE0`), White cards, Terracotta/Indigo/Sage/Plum accents | **Cohesive** |
| `/admin` Login Card (`AdminDashboardClient.tsx:523–571`) | Light Sunlit Ivory & White card (`gold-shimmer-btn`) | **Cohesive** |
| `/admin` Authenticated Dashboard (`AdminDashboardClient.tsx:574+`) | Legacy Dark Midnight (`bg-[#151515]`, `#292725`, `#D4C5A5`, `#F1EBDD`) | **Jarred transition** — logging in snaps abruptly from light login to dark studio |
| Floating `Author Studio` Bar & Visual Edit Modals (`AdminEditProvider`, `BookInlineModal`, `StoryInlineModal`, `EditableText`, `EditableImage`, `AuthorAlbumModal`, `QuoteCardModal`) | Legacy Dark Midnight (`bg-[#191817]` / `#151515`, `backdrop-blur-sm/md`) | **Inconsistent** with the sunlit public cards behind them |
| Social Share Cards (`/opengraph-image`, `/books/[slug]/opengraph-image`) | Legacy Dark Charcoal/Gold radial gradient (`#292725` -> `#151515`) | **Inconsistent** with live sunlit site brand |
| Legacy CSS Token Naming (`src/app/globals.css:16–21`) | `@theme inline` exposes `--color-midnight: #fbf7f0`, `--color-charcoal: #ffffff`, `--color-ivory: #1f1b18` | **Confusing semantic inversion** for future developers |

---

## 2. Typography & Font Consistency

- **Fonts Loaded (`src/app/layout.tsx`):**
  1. `Cormorant Garamond` (weights 400–700, normal & italic) — literary display headings & blockquotes (`.font-literary`).
  2. `Plus Jakarta Sans` (weights 300–600) — clean UI & body copy.
  3. `Noto Serif Devanagari` (weights 400–700) — crisp Hindi script fallback for both serif and sans stacks.
- **Strengths:** Generous editorial line-height (`leading-[1.85]`–`leading-[1.95]`) makes both English and Devanagari prose highly readable; `/stories/[slug]` adds reader-controlled font scaling (`A-`, `A`, `A+`).
- **Minor Typographical Quirks:**
  - `HomeClient.tsx` H1 (`text-[2.35rem] uppercase sm:text-6xl lg:text-[4.35rem]`) renders nicely on English `ANURAG VERMA`, though very long Hindi titles or uppercase words on `< 360px` viewports remain untested in a live headless browser.
  - Bilingual English/Hindi titles mix cleanly, though *The Last Goodbye I Never Got (हिंदी Edition)* keeps Latin script in the title inside Hindi mode.

---

## 3. Page-by-Page Design & UX Observations

### `/` Homepage (`HomeClient.tsx`)
- **Strengths:** Well-paced 9-band editorial flow: Hero → Mood & Genre Explorer strip → About card → Featured Book centerpiece → Upcoming Books → 4 colour-coded Reading Room cards → Reader Reviews + Newsletter Dispatch → 6-step Journey grid → Publisher & Contact split finale.
- **Visual Polish Details:**
  - Side-by-side EN & HI edition cards sit cleanly below the framed author portrait without overlapping the photo; the Hindi card has an intentional hover elevation/tilt flourish.
  - Horizontal scrollable `Explore by Mood & Genre` strip (`no-scrollbar`) keeps mobile compact.
- **UX Gaps:**
  - `priceDisplay` (`₹419`) is stored in `seed.ts` but omitted from Featured Book UI, forcing price-conscious readers to leave to Amazon/Flipkart/Pothi to check price.
  - Because Hero places text first (`lg:col-span-7`) and the Portrait + Book Editions (`lg:col-span-5`) second in DOM order, mobile users (~390px wide) scroll past eyebrow, H1, tagline, subtitle, quote, 3 CTAs, and 3 stats before seeing the author portrait or book covers.

### `/about` (`AboutClient.tsx`)
- **Strengths:** Left-anchored framed portrait + quote paired with cleanly numbered (`01`–`04`) colour-striped bio subsections, 6 colour-coded Literary Interest chips, Author Profile fact table, 3-column mobile-friendly `In Frame` gallery, and direct Contact box.
- **UX Gaps:** No press/media section; 3-column `In Frame` gallery uses static hardcoded captions (`Quiet Reflections`, `Official Portrait`, `Moments Along the Way`) that cannot be edited via Visual Edit Mode, unlike `AUTHOR_ALBUM_PHOTOS` or `bioSections`.

### `/books` & `/books/[slug]` (`BooksClient.tsx`, `BookDetailClient.tsx`)
- **Strengths:** 3D interactive `BookCoverCard` front/back toggle works smoothly cleanly via CSS `perspective: 1200px`; `BookDetailClient` includes `View Full Jacket Spread` zoom lightbox, Sample Excerpt modal, Quote Card PNG creator, and Release Waitlist for forthcoming books.
- **UX Gaps:**
  - `/books` only filters by publication status (`All`, `Published`, `Coming Soon`) — no language or genre filter.
  - Book 2 (*Lessons of the Heart*) has no back cover image (falls back to a **dark `#201E1C` CSS back cover** with text inside `BookCoverCard.tsx:110`, which looks acceptable as a dark hardcover book back, though creating a designed back cover would match Books 1 & 3).
  - *The Missing Chapters* Hindi back cover (`missing-chapters-hi-back.jpg` generated earlier) contains a blank white barcode box in the lower-right corner (visually observed in artifact inspection).

### `/stories` & `/stories/[slug]` (`StoriesClient.tsx`, `StoryReaderClient.tsx`)
- **Strengths:** Category colour palette (Indigo `#2B4C7E`, Rose `#9E3B52`, Terracotta `#C2592B`, Plum `#7A3E8F`, Sage `#2E6F5E`) gives the Reading Room immediate visual warmth and hierarchy. `StoryReaderClient` defaults to sunlit paper with an optional Night Mode (`Moon`/`Sun`) toggle and `A-/A/A+` typography control.
- **UX Gaps:**
  - `whitespace-pre-line` relies cleanly on `\n\n` breaks, but there is no reading-progress indicator bar on long pieces.
  - No pagination or "Load More" on `/stories` if the catalogue grows beyond ~20–30 writings.

### `/journey` (`JourneyClient.tsx`)
- **Strengths:** Colour-coded chronological timeline (`01 · Childhood & Family` to `06 · Reflection & Writing`) with aligned rail dots (`-left-[28px] sm:-left-[36px]`) and pill highlights.
- **UX Gaps:** Years mix exact dates (`10 Sept 2002`), ranges (`School Years`, `Teenage Years`, `Higher Studies`), and years (`2025`, `2026`); adding a subtle Era filter or compact jump nav would help as milestones grow.

### `/publisher` & `/contact` & `/privacy` & `/copyright`
- **Strengths:** `/publisher` highlights both official imprint partners (`Pothi.com` + `Notion Press`) clearly alongside catalog cards. `/contact` includes deep-link pre-selection (`?type=signed_copy&book=...`), crisp form states, and colour-coded social badges. Legal pages are clean and readable in both languages.
- **UX Gaps:** If `publisherLogoUrl` is empty (default), `/publisher` renders a generic `Building2` icon box ("Official Imprint") rather than a dedicated publisher logo. `/contact` gives immediate visual confirmation in-page, with no email copy/confirmation or reference ID.

### `/admin` (`AdminDashboardClient.tsx`)
- **UX Gaps:**
  - **Major Visual Break:** Switching from the bright ivory Login card into the dark `#151515` Studio Dashboard with dark `#151515` inputs and muted `#D4C5A5` buttons clashes with the rest of the site.
  - Large monolithic component (`2,027` lines) handling 6 tabs; on narrow mobile screens (< 640px), tab wrapping and multi-column forms (`grid-cols-2`, `grid-cols-4`) remain dense.
  - Note: While Books & Stories have live delete buttons in `/admin`, Journey and Reviews inside Settings tab (`AdminDashboardClient.tsx:1807–1915`) only expose `Save Milestone` / `Save Review` (delete/add for Journey exists only via Visual Edit Mode in `JourneyClient.tsx`, and neither add nor delete exists for Reviews in `/admin`!).

---

## 4. Accessibility & Interaction Audit (Source Inspection)

1. **Modal Focus & Keyboard Handling Gap:** None of the modal dialogs (`AuthorAlbumModal`, `QuoteCardModal`, `EditableText`, `EditableImage`, `BookInlineModal`, `StoryInlineModal`, `HomeClient` excerpt modal, `BookDetailClient` excerpt/spread modals) implement `Escape` key dismissal, initial focus management, or focus trapping—users navigating by keyboard (`Tab`) can tab behind open backdrops.
2. **Clickable Non-Button Containers / Nested Elements:**
   - `AuthorAlbumModal.tsx:117` uses `<div role="button" tabIndex={0}>` containing `<label>` (`onClick={e => e.stopPropagation()}`), which works visually but nests interactive elements inside a `role="button"`.
   - `EditableText.tsx` wraps inline editable spans inside `<Link>` elements in some spots (e.g., if placed inside links, though currently most `EditableBilingual` instances sit outside `<Link>`s except headings/quotes; `stopPropagation` is implemented to mitigate link clicks during edit mode).
3. **Scroll & Animation Performance:** `Reveal.tsx` was previously simplified to an instant `<div>`, eliminating `IntersectionObserver` fade-in delays, and sticky `Navbar.tsx` has zero backdrop blur. Remaining `backdrop-blur-md`/`sm` classes sit only on conditionally rendered modals and the admin studio bar.
4. **Live Browser Verification Caveat:** Because Playwright / real Chromium visual testing was not run during this audit pass, exact computed pixel wrapping on 360px/390px/768px/1440px viewports and runtime modal focus behavior are **not browser-verified** and remain source-inspected findings.
