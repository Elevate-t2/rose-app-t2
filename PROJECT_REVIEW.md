# Rose App — Architecture Documentation & Code Review Report

This document provides **verified architecture documentation** and a **role-based code review** of the **Rose App** project, conducted using the criteria defined in [REVIEW_ROLES.md](./REVIEW_ROLES.md).

> **Tooling Note:** During this review, shell execution (`run_command`) was unavailable in the environment (`powershell` executable not found in `%PATH%`), so `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build` were not executed. All findings below are based on direct static inspection of the source files.

---

## 1. Project Overview & Verified Architecture

### Tech Stack (`package.json`)
- **Framework:** Next.js `16.4.3` (App Router) + React `19.3.1`
- **Language:** TypeScript `^5.8.3` (`strict: true` in `tsconfig.json`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss` `^4.3.3`, `tw-animate-css`), shadcn/ui (`new-york` style in `components.json`), semantic CSS tokens in `globals.css`
- **i18n:** `next-intl` `^4.14.9` (`en` default, `ar` RTL)
- **Auth:** `next-auth` `^4.24.15` (Credentials provider + JWT strategy)
- **Data Fetching & State:** `@tanstack/react-query` `^5.107.1` + Next.js Server Actions + `server-only` fetch utilities
- **Forms & Validation:** `react-hook-form` + `zod` (`@hookform/resolvers`)
- **Notifications & Theme:** `sonner`, `next-themes`

### Verified Directory Structure (Inspected Paths)
- `globals.css` — Root stylesheet with Layer 1 primitives, Layer 2 light/dark semantic tokens, Layer 3 `@theme inline`, marquee & product hover CSS.
- `public/assets/index.ts` — Exports `LOGO` (`/assets/images/logo.png`) and `FAVICON` (`/assets/icons/favicon.svg`).
- `src/proxy.ts` — Next.js 16 `next-intl` middleware (`export function proxy(...)`).
- `src/auth.ts`, `src/auth.config.ts`, `src/app/api/auth/[...nextauth]/route.ts` — NextAuth configuration and route handler.
- `src/i18n/` — `routing.ts`, `request.ts`, `navigation.ts`, and `messages/en.json` + `messages/ar.json`.
- `src/app/[locale]/layout.tsx` — Root locale layout (Google fonts: `Sarabun`, `Tajawal`, `Pinyon_Script`, RTL/LTR `dir`, `NextIntlClientProvider`, `AppProviders`).
- `src/app/[locale]/(main)/` — Main storefront layout (`Header` + `Footer`):
  - `page.tsx` — Home page (`BestSellingSection`, `MostPopularSection`, `GallerySection`, `TestimonialsSection`, `CompaniesSection`)
  - `product/[id]/page.tsx` — Product details & related products
  - `wishlist/page.tsx` — Wishlist page (SSR session check + `WishlistView`)
- `src/app/[locale]/(auth)/` — Split-screen auth layout (`AuthLayout`):
  - `login/page.tsx`
  - `forgot-password/page.tsx`
- `src/app/[locale]/account/` — Account settings (`AccountLayout`, `ProfilePage` with server-side `getProfile()` redirect to `/login`, `lib/server/authorized-fetch.ts`).
- `src/app/[locale]/reviews/` — Product reviews components (`ProductReviews`, `ReviewsSkeleton`) imported by `ProductDetailsView`.
- `src/shared/` — Shared providers (`AppProviders`, `QueryProvider`, `SonnerProvider`, `ThemeProvider`, `ServiceWorkerProvider`), UI primitives (`src/shared/ui/`), layout components (`header/`, `footer/`, `home/`), and API/wishlist/subscription utilities (`src/shared/lib/`).

---

## 2. Role-Based Review Findings

### Role 1: Next.js 16 & Architecture Lead

| Severity | Finding | Location |
| --- | --- | --- |
| **Critical** | `typescript: { ignoreBuildErrors: true }` is enabled in Next config, allowing broken TypeScript code to pass `next build`. | `next.config.ts#L23-L25` |
| **High** | **Route mismatch (`/product` vs `/products`):** Navbar (`navItems`) and Footer (`discoverLinks`) link to `/products`, while `BestSellingSection` (`Explore gifts`) and `WishlistView` (`goToProducts`) route to `/product`. | `src/shared/lib/constants/navbar.constant.ts#L5`, `src/shared/components/home/best-selling-section.tsx#L37`, `src/app/[locale]/(main)/wishlist/_components/wishlist-view.tsx#L58` |
| **Medium** | **Inconsistent layout grouping:** `src/app/[locale]/account/` sits outside `(main)/`, so account pages do not render `Header` or `Footer`. Meanwhile `src/app/[locale]/reviews/` is placed inside `app/[locale]/` even though it is a feature component folder consumed by `ProductDetailsView`, not a route. | `src/app/[locale]/account/layout.tsx`, `src/app/[locale]/(main)/product/[id]/_components/product-details-view.tsx#L3-L4` |
| **Medium** | **Stale project documentation & config paths:** `globals.css` lives at the repo root (imported via `../../../globals.css` in `src/app/[locale]/layout.tsx`), whereas `components.json` and `README.md` reference `src/app/globals.css`. `README.md` also references `messages/en.json` instead of `src/i18n/messages/en.json`. | `src/app/[locale]/layout.tsx#L12`, `components.json#L7`, `README.md#L76-L81` |

---

### Role 2: TypeScript & Code Quality Reviewer

| Severity | Finding | Location |
| --- | --- | --- |
| **Low** | **Spelling typo in component & filename:** `SubscritionForm` in `subscrition-form.tsx` (missing `p` in "Subscription"), re-exported in `src/shared/components/footer/index.ts`. | `src/shared/components/footer/subscrition-form.tsx#L17`, `src/shared/components/footer/index.ts#L4` |
| **Low** | **Formatting drift:** `src/auth.ts` (lines 69–74) has broken indentation; `src/shared/components/header/nav/navbar.tsx` has extra blank lines; `src/shared/components/home/best-selling-section.tsx` and `src/shared/lib/utils/api.ts` use 4-space indentation instead of the 2-space rule in `.prettierrc.json`. | `src/auth.ts#L69-L74`, `.prettierrc.json#L4` |
| **Low** | **Inconsistent API path convention:** `fetchProducts` / `fetchOccasions` / `fetchCatalogProducts` pass `"/api/..."` to `buildUrl`, while `fetchProductById` and `fetchRelatedProductsByFilter` pass `"/products..."`. `buildUrl` strips `/api`, so both work, but the usage is inconsistent. | `src/shared/lib/utils/api.ts#L88,L111,L121,L188` |

---

### Role 3: Authentication & Security Reviewer

| Severity | Finding | Location |
| --- | --- | --- |
| **Good** | `accessToken` is stored in the NextAuth JWT and read server-side via `getJwt` in `authorizedFetch` (`src/app/[locale]/account/lib/server/authorized-fetch.ts`), without exposing `accessToken` on `session.user`. | `src/auth.ts#L59-L74`, `src/app/[locale]/account/lib/server/authorized-fetch.ts#L7-L13` |
| **High** | **Header `LoginButton` ignores session state:** `LoginButton` always renders `"Login"` and routes to `/login` even when the user is already authenticated, offering no account/profile link or logout entry point in the header. | `src/shared/components/header/login-button.tsx#L9-L23` |
| **Medium** | **Cross-feature coupling:** `getWishlistAction` (in `src/shared/lib/actions/wishlist/`) imports `authorizedFetch` from `src/app/[locale]/account/lib/server/authorized-fetch`. Shared server utilities should live in `src/shared/lib/server/` rather than inside a route folder. | `src/shared/lib/actions/wishlist/get-wishlist.action.ts#L3` |

---

### Role 4: Internationalization (i18n) & RTL/LTR Reviewer

| Severity | Finding | Location |
| --- | --- | --- |
| **High** | **`FooterLinks` uses `next/link` instead of `@/i18n/navigation`:** Using Next.js's raw `Link` bypasses `next-intl` locale-aware routing and can drop the active `/en` or `/ar` locale prefix. | `src/shared/components/footer/footer-links.tsx#L2` |
| **Medium** | **Hardcoded `alt` text in `AuthLayout`:** `alt="Gift boxes"` is hardcoded in English instead of using `getTranslations`. | `src/app/[locale]/(auth)/layout.tsx#L42` |
| **Medium** | **RTL border divider bug in `Header`:** `divide-x divide-border` does not automatically invert cleanly in RTL without `rtl:divide-x-reverse` or logical borders. | `src/shared/components/header/header.tsx#L39` |
| **Medium** | **Translation parity & casing inconsistencies:** `ar.json` contains extra keys (`Login.DontHaveAccount`, `ForgotPassword.DontHaveAccount`) not present in `en.json`. Namespace casing mixes PascalCase (`Login`, `ForgotPassword`) with lowercase/camelCase (`account`, `wishlist`, `reviews`). Also `ar.json` line 57 has a grammatical gender mismatch (`"وصل الباقة طازجًا"` instead of `"وصلت الباقة طازجة"`). | `src/i18n/messages/ar.json#L57,L276,L310`, `src/i18n/messages/en.json#L259,L292` |
| **Low** | **Manual locale arrow check:** `SubscritionForm` checks `locale === "en" ? <ArrowRight /> : <ArrowLeft />` instead of using `<ArrowRight className="rtl:rotate-180" />` like `BestSellingSection` and `WishlistView`. | `src/shared/components/footer/subscrition-form.tsx#L79` |

---

### Role 5: UI/UX, Design System & Accessibility Reviewer

| Severity | Finding | Location |
| --- | --- | --- |
| **High** | **Undefined CSS token `text-destructive-foreground`:** `WishlistButton` uses `text-destructive-foreground` on the wishlist badge, but `--color-destructive-foreground` / `--destructive-foreground` is not defined in `globals.css`. | `src/shared/components/header/wishlist-button.tsx#L22`, `globals.css#L253-L272` |
| **High** | **`SonnerProvider` breaks `"system"` theme mode:** `SonnerProvider` reads `theme` instead of `resolvedTheme` from `next-themes`, so `"system"` mode always forces `"light"` toasts even when the OS is in dark mode. `position="top-right"` is also hardcoded regardless of RTL. | `src/shared/providers/sonner.provider.tsx#L7-L15` |
| **High** | **Permanently disabled "Add to Cart" CTA in Wishlist:** `WishlistItemRow` renders `<Button ... disabled>` with no `onClick` handler for in-stock items. | `src/app/[locale]/(main)/wishlist/_components/wishlist-item-row.tsx#L107-L116` |
| **Medium** | **Hardcoded colors violating semantic token rules:** `NavMenu` uses `text-pink-200 dark:text-red-950`, `SubscritionForm` uses `text-white` and `dark:text-zinc-900`, `WishlistItemRow` uses `text-black fill-black`, and `LoginForm` uses `text-bg-primary` (a background token) for text color. | `src/shared/components/header/nav/nav-menu.tsx#L22`, `src/shared/components/footer/subscrition-form.tsx#L70,L76`, `src/app/[locale]/(main)/wishlist/_components/wishlist-item-row.tsx#L67-L68`, `src/app/[locale]/(auth)/login/_components/login-form.tsx#L71,L94` |
| **Medium** | **Navbar responsiveness:** `NavMenu` uses a flat `flex ... gap-15` list with no mobile drawer or horizontal scroll/wrap handling on small viewports. | `src/shared/components/header/nav/nav-menu.tsx#L12` |

---

### Role 6: State Management & Data Fetching Reviewer

| Severity | Finding | Location |
| --- | --- | --- |
| **Medium** | **Shared module-level sync flag & duplicate `useWishlist` effects:** `let isSyncingGuestWishlist = false` is module-scoped, while both `WishlistButton` (in `Header` on every page) and `WishlistView` call `useWishlist()`. Both mount the guest-sync `useEffect`, and `WishlistButton` triggers `useGetWishlist()` without `initialIsAuthenticated` / `initialItems`. | `src/shared/lib/apis/wishlist/use-wishlist.ts#L28,L65-L96`, `src/shared/components/header/wishlist-button.tsx#L11` |
| **Medium** | **Mixed caching strategies:** `fetchJson` in `src/shared/lib/utils/api.ts` uses `next: { revalidate: 60 }`, whereas `authorizedFetch` uses `cache: "no-store"`. This is appropriate for public catalog vs. user data, but `fetchBestSellingProducts` / `fetchProductById` should document/align revalidation tags if mutations affect them. | `src/shared/lib/utils/api.ts#L58`, `src/app/[locale]/account/lib/server/authorized-fetch.ts#L77` |
