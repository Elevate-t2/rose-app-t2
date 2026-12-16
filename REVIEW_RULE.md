# Sprint 4 Code Review Rule — Rose App

This rule defines the five mandatory review areas and team-specific engineering decisions for evaluating Pull Requests in `Elevate-t2/rose-app-t2`.

---

## 1. Performance

- **Next.js Image Optimization**: Use `next/image` with explicit `width`/`height` or `fill` + accurate `sizes`. Set `priority` only on above-the-fold LCP images (`Header` logo, hero/auth cover, primary product gallery image).
- **Bundle Size & Client Boundaries**: Keep App Router `page.tsx` and `layout.tsx` files as Server Components. Push `"use client"` down to interactive leaf components (`NavMenu`, `ProductCard`, `ProductsFilters`, `LoginForm`, etc.) and avoid importing heavy client-only libraries into server bundles.
- **Data Fetching & Caching**: Use parallel `Promise.all` where independent server fetches exist, configure `next: { revalidate }` appropriately for catalog/storefront data, and wrap async server sections in `<Suspense>` boundaries so streaming works without blocking the full page.
- **Re-renders & Effects**: Avoid duplicate `useEffect` syncs across mounted components (e.g., guest wishlist sync running in both `WishlistButton` and `WishlistView`).

---

## 2. Optimization

- **Zero Dead Code & Unused Artifacts**: Remove placeholder/empty route files, leftover `console.log` statements (e.g., `SearchBar` `onChange`), and duplicate i18n keys.
- **Shared Helpers & Constants**: Reuse shared helpers (`getProductPricing`, `cn`, `isDashboardRouteActive`) and centralized route/nav constants instead of duplicating formatting or routing logic.
- **Build & Type Safety**: Keep `typescript.ignoreBuildErrors` disabled in `next.config.ts` so `tsc --noEmit` and `next build` catch all type mismatches early.

---

## 3. Accessibility

- **Semantic Landmarks**: Every page must render a single `<main>` landmark (never nested `<main>` tags), `<header>`, `<nav>` with descriptive `aria-label`, and `<footer>`.
- **Heading Hierarchy**: Maintain sequential headings (`h1` -> `h2` -> `h3`) without skipping levels. Every page should have a clear `<h1>`.
- **Keyboard & ARIA**: Interactive controls must use native `<button>`/`<a>` elements or accessible Radix primitives, with `aria-current="page"` for active navigation links and `aria-disabled` / `aria-busy` where applicable.
- **RTL Support**: Use logical Tailwind CSS utilities (`start-*`, `end-*`, `ps-*`, `pe-*`, `ms-*`, `me-*`, `rtl:rotate-180`, `rtl:divide-x-reverse`) instead of physical `left-*`/`right-*` classes.

---

## 4. SEO

- **Metadata & Localized Titles**: Route pages should export `metadata` or `generateMetadata` (localized via `getTranslations`) rather than relying solely on the root `[locale]/layout.tsx` fallback.
- **Dynamic Product Metadata**: Detail pages (`/product/[id]`) should generate title/description/OpenGraph metadata from the fetched product.
- **Image `alt` Attributes**: Meaningful content images must have descriptive, localized `alt` text (`product.title`, `t("logoAlt")`). Purely decorative images must use `alt=""` (never hardcoded English strings in localized layouts).
- **Canonical & Localized Links**: Use `@/i18n/navigation` (`Link`, `useRouter`, `usePathname`, `redirect`) consistently so all internal links preserve locale prefixes.

---

## 5. Logic

- **Type Alignment with Backend Contracts**: Keep shared API types (`DiscountType`, `Product`, `WishlistProduct`) aligned with actual backend responses (`"PERCENT" | "PERCENTAGE" | "FIXED" | null`) without `any` or unsafe type assertions.
- **Auth & Session Awareness**: UI elements reflecting auth state (`LoginButton`, `DashboardUserMenu`, protected routes) must read session state cleanly and redirect unauthenticated users safely.
- **Error & Empty States**: Handle loading, empty, and error states explicitly without crashing on `null`/optional fields (`rating`, `discountValue`, `gallery`).

---

## Team-Specific Engineering Decisions

1. **Server-First Initial Data Fetching**:
   Fetch initial page data on the server whenever possible (e.g., `BestSellingSection`, `MostPopularSection`, `wishlist/page.tsx`, `account/page.tsx`) and pass `initialItems`/`initialData` into client hooks (`useQuery`) instead of triggering client-only initial fetches.
2. **Centralized API & Mutation Layer**:
   Keep API mutations and authorized server requests inside `src/shared/lib/apis/` and server actions (`authorizedFetch`, wishlist/profile actions). UI components must never embed raw authenticated `fetch` calls directly.
3. **Feature & Shared Module Organization**:
   Place reusable cross-route components in `src/shared/components/`, shared APIs/types/utilities in `src/shared/lib/`, and route-specific UI/hooks in colocated `_components/` or `_hooks/` folders next to their App Router `page.tsx`.
