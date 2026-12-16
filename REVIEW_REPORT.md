# Sprint 4 Full Project Review Report (PR #30)

This report consolidates all findings across the five required review areas (**Performance**, **Optimization**, **Accessibility**, **SEO**, and **Logic**), including items previously tracked in `MENTOR_EDITS.md` and findings discovered via our **Team-Specific Engineering Decisions**.

---

## 1. Findings & Action Status

| # | Area | File Path | Problem | Impact | Recommended Fix | Status |
|---|---|---|---|---|---|---|
| 1 | Logic | `next.config.ts` | `typescript: { ignoreBuildErrors: true }` hid type errors during build. | Broken TypeScript contracts reached PRs undetected. | Remove `ignoreBuildErrors` and fix surfaced type errors. | **Applied** |
| 2 | Logic | `src/types/product.ts`, `src/shared/lib/types/wishlist/wishlist.ts` | `DiscountType` excluded `"PERCENTAGE"` while `WishlistProduct` and `getProductPricing` supported it, causing `TS2345` in `WishlistItemRow`. | `npm run typecheck` and `npm run build` failed. | Widen `DiscountType` in `src/types/product.ts` to `"PERCENT" \| "PERCENTAGE" \| "FIXED" \| null` and use `DiscountType` in `WishlistProduct`. | **Applied** |
| 3 | Optimization | `src/app/[locale]/(dashboard)/dashboard/` (7 empty files) | Seven 0-byte placeholder dashboard files (`layout.tsx`, `page.tsx`, and 5 files in `_components/`) were accidentally included in this PR. | Pollutes Sprint 4 PR and conflicts with the separate Dashboard PR. | Delete the 7 empty dashboard files from this branch only. | **Applied** |
| 4 | Accessibility / RTL | `src/shared/components/header/nav/nav-menu.tsx` | Active link underline used physical `after:left-0` instead of logical `after:start-0`, plus lacked flex-wrap for smaller viewports. | Misaligned underline in Arabic RTL and horizontal overflow on narrow screens. | Replace `after:left-0` with `after:start-0` and use `flex-wrap`. | **Applied** |
| 5 | Accessibility / RTL | `src/shared/components/header/header.tsx` | `divide-x divide-border` without `rtl:divide-x-reverse`. | Divider order/borders look reversed in Arabic RTL. | Add `rtl:divide-x-reverse`. | **Applied** |
| 6 | SEO / Accessibility | `src/app/[locale]/(main)/page.tsx` | Home page rendered sections inside a fragment (`<>...</>`) with no `<main>` landmark and no `<h1>`. | Missing primary `<main>` landmark and top-level heading for screen readers and SEO. | Wrap Home sections in `<main>` (applied) and add a visually-hidden or hero `<h1>` + `generateMetadata` (pending). | **Applied** (`<main>`) / **Pending** (`<h1>` & metadata) |
| 7 | SEO / Accessibility | `src/app/[locale]/(auth)/layout.tsx` | Decorative cover image used hardcoded English `alt="Gift boxes"`. | Screen readers announce English text on Arabic `/ar/login` and `/ar/forgot-password`. | Set `alt=""` on the decorative cover image. | **Applied** |
| 8 | SEO | `src/app/[locale]/(main)/product/[id]/page.tsx`, `src/app/[locale]/product/page.tsx`, `src/app/[locale]/(main)/wishlist/page.tsx` | Pages rely solely on root `[locale]/layout.tsx` static metadata (`"Rose App"`). | Poor search snippets and identical tab titles across product, catalog, and wishlist pages. | Add `generateMetadata` per route using localized titles and fetched product details. | **Pending** |
| 9 | SEO | `src/shared/components/home/gallery-section.tsx` | All 6 gallery images share the exact same `t("imageAlt")` string. | Reduces image accessibility and SEO specificity. | Provide distinct per-image alt keys or descriptive captions. | **Pending** |
| 10 | Performance | `src/app/[locale]/(main)/page.tsx`, `src/shared/components/home/most-popular-section.tsx` | `MostPopularSection` awaits `fetchOccasions()` sequentially before `fetchMostPopularProducts()`, and `(main)/page.tsx` has no `<Suspense>` boundaries around server sections. | Increases TTFB/LCP waterfall on the Home page. | Wrap async Home sections in `<Suspense>` and parallelize independent fetches where possible. | **Pending** |
| 11 | Performance | `src/app/[locale]/(main)/product/[id]/page.tsx` | Sequential `await fetchProductById(id)` -> `await fetchRelatedProducts(...)` without `<Suspense>` around related products. | Delays initial page stream until related products resolve. | Stream related products in a `<Suspense>` boundary. | **Pending** |
| 12 | Performance | `src/shared/components/header/search-bar.tsx` | Client component calls `useSearchParams()` inside `Header` without a `<Suspense>` boundary, and `onChange` contains a `console.log("hi")` placeholder. | Can trigger Next.js de-opt/CSR bailout warnings and leaves debug logs in production. | Wrap `<SearchBar />` in `<Suspense>` inside `Header` and remove `console.log("hi")`. | **Pending** |
| 13 | Logic / i18n | `src/shared/components/footer/footer-links.tsx` | Imported `Link` from `next/link` instead of `@/i18n/navigation`. | Footer navigation dropped the active locale prefix. | Switch to `import { Link } from "@/i18n/navigation"`. | **Applied** |
| 14 | Logic / UX | `src/shared/providers/sonner.provider.tsx` | Used raw `theme` (`"system"`) and fixed toast corner regardless of locale. | Incorrect toast theme in system mode and wrong corner in Arabic RTL. | Use `resolvedTheme` and set `position={locale === "ar" ? "top-left" : "top-right"}`. | **Applied** |
| 15 | Logic / Tokens | `src/shared/components/header/wishlist-button.tsx`, `nav-menu.tsx`, `subscrition-form.tsx`, `wishlist-item-row.tsx`, `login-form.tsx` | Undefined token `text-destructive-foreground` and hardcoded color classes (`text-pink-200`, `text-white`, `text-black`, `text-bg-primary`). | Inconsistent dark mode and theme token usage. | Replace with semantic tokens (`text-text-inverse`, `text-text-secondary-faint`, `text-text-on-elevated`, `text-text-primary`). | **Applied** |
| 16 | Logic | `src/shared/components/header/login-button.tsx` | Login button did not reflect authenticated user session. | Logged-in users still saw "Login" instead of their profile link. | Read `useSession()` and route authenticated users to `/account`. | **Applied** |
| 17 | Logic | `src/shared/components/home/best-selling-section.tsx`, `wishlist-view.tsx` | Linked to `/product` instead of `/products` (or vice-versa mismatch with navbar/footer constants). | Broken navigation links between sections. | Align links with route constants. | **Applied** |
| 18 | Logic / i18n | `src/i18n/messages/ar.json`, `subscrition-form.tsx` | Arabic grammar typo in `testimonials.items.one.quote`, orphan `DontHaveAccount` keys, and manual locale check on arrow icon. | Inconsistent i18n parity and RTL arrow rendering. | Fixed Arabic grammar, removed orphan keys, and switched arrow to `rtl:rotate-180`. | **Applied** |
| 19 | Logic *(Team Decision #2 & #3)* | `src/app/[locale]/account/lib/server/authorized-fetch.ts` | Shared auth fetch helper lives inside the `account` route folder instead of `src/shared/lib/server/`. | Violates Team Decision #3 (shared utilities in `src/shared/lib/`) and couples other features to `account/`. | Move to `src/shared/lib/server/authorized-fetch.ts` and update imports. | **Pending** |
| 20 | Logic *(Team Decision #1)* | `src/shared/lib/apis/wishlist/use-wishlist.ts` | Guest-to-server wishlist sync `useEffect` can run in multiple mounted consumers (`WishlistButton` and `WishlistView`). | Duplicate sync requests on login. | Deduplicate guest sync (module-level guard or single provider/owner). | **Pending** |
| 21 | Logic *(Team Decision #3)* | `src/app/[locale]/account/layout.tsx`, `src/app/[locale]/reviews/` | `account` and `reviews` sit directly under `app/[locale]/` rather than `(main)` or dedicated feature folders. | Inconsistent route group structure and shared layout reuse. | Align route group placement with team structure. | **Pending** |
| 22 | Logic | `src/app/[locale]/(main)/wishlist/_components/wishlist-item-row.tsx` | In-stock "Add to Cart" button is `disabled` without cart mutation wiring. | Users cannot add wishlist items to cart yet. | Wire to cart mutation and show `toast.success(t("addedToCart"))` once cart module merges. | **Pending** |
| 23 | Optimization | `src/shared/components/footer/subscrition-form.tsx`, `README.md`, `components.json` | Typo in filename `subscrition-form.tsx` (`SubscritionForm`) and stale paths in `README.md` / `components.json`. | Confusing symbol names and outdated onboarding docs. | Rename component/file to `subscription-form.tsx` (`SubscriptionForm`) and update docs. | **Pending** |
| 24 | Optimization | `MENTOR_EDITS.md` | Tracking file `MENTOR_EDITS.md` existed as a separate deliverable. | Duplicates the review report. | Consolidate all items into `REVIEW_REPORT.md` and remove `MENTOR_EDITS.md`. | **Applied** |

---

## 2. Findings Discovered via Team-Specific Engineering Decisions

- **Team Decision #1 (Server-First Initial Data Fetching)** surfaced **Finding #10, #11, and #20**: `MostPopularSection` and `product/[id]/page.tsx` perform sequential server fetches without `<Suspense>` streaming, and `use-wishlist.ts` runs client-side guest-sync effects in multiple components even when initial wishlist items are already fetched on the server.
- **Team Decision #2 (Centralized API & Mutation Layer)** & **Team Decision #3 (Feature & Shared Module Organization)** surfaced **Finding #19 and #21**: `authorized-fetch.ts` is nested inside `src/app/[locale]/account/lib/server/` instead of `src/shared/lib/server/`, and `reviews/` / `account/` sit outside the `(main)` route group.

---

## 3. Overlapping PR Coordination

| File | Overlaps With | Belongs to This PR (#30) | Coordinate With Other PR Owners |
|---|---|---|---|
| `src/shared/components/header/header.tsx` | Header / Search / Notification PRs | `rtl:divide-x-reverse` RTL divider fix | Coordinate `<Suspense>` wrapping for `SearchBar` and header layout changes. |
| `src/shared/components/header/login-button.tsx` | Auth / Header PRs | Session-aware `useSession()` display & `/account` redirect | Coordinate any UI/dropdown changes if header auth menu is refactored. |
| `src/shared/components/header/nav/nav-menu.tsx` | Navigation / Route PRs | `after:start-0` RTL fix, `flex-wrap`, semantic active token | Coordinate `navbar.constant.ts` route paths (`/product` vs `/products`). |
| `next.config.ts` | Build / Image domain PRs | Re-enabling TypeScript checking (`ignoreBuildErrors` removed) | Coordinate any new `images.remotePatterns` additions. |

**Recommended Merge Order:**
1. Merge the standalone `DiscountType` / `product.ts` type fix (or this PR's P0 type fix) first so `npm run typecheck` and `npm run build` are green on target.
2. Merge **PR #30 (`review/sprint-4-full-project`)** (with the 7 empty dashboard files and `MENTOR_EDITS.md` removed).
3. Rebase open feature PRs (`feat/dashboard-shell-navigation`, header/cart PRs) onto the updated target branch.
