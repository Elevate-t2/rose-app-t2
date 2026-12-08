# Mentor Change Requests & Applied Fixes (`MENTOR_EDITS.md`)

**Status Legend:**
- `[x]` Applied in this pass
- `[ ]` Pending (requires feature integration, file moves across unknown imports, or terminal verification)

---

## P0 — Critical (Build & Type Safety)

### 1. [x] Re-enable TypeScript checking during Next.js builds
- **File:** `next.config.ts`
- **Fix Applied:** Removed `typescript: { ignoreBuildErrors: true }` from `nextConfig`.
- **Verification Note:** Run `npm run typecheck` and `npm run build` locally to confirm zero TypeScript errors.

---

## P1 — High (Broken Routes, Tokens, Theme & Auth UX)

### 2. [x] Fix `/product` vs `/products` route mismatch
- **Files:**
  - `src/shared/components/home/best-selling-section.tsx`
  - `src/app/[locale]/(main)/wishlist/_components/wishlist-view.tsx`
- **Fix Applied:** Updated `/product` links/redirects to `/products` to match `navbar.constant.ts` and `footer.constants.ts`.

### 3. [x] Fix `FooterLinks` to use localized `next-intl` navigation
- **File:** `src/shared/components/footer/footer-links.tsx`
- **Fix Applied:** Replaced `import Link from "next/link"` with `import { Link } from "@/i18n/navigation"`.

### 4. [x] Fix `SonnerProvider` `"system"` theme & RTL position
- **File:** `src/shared/providers/sonner.provider.tsx`
- **Fix Applied:** Switched from `theme` to `resolvedTheme` via `useTheme()`, and set `position={locale === "ar" ? "top-left" : "top-right"}` using `useLocale()`.

### 5. [x] Fix undefined `text-destructive-foreground` token in `WishlistButton`
- **File:** `src/shared/components/header/wishlist-button.tsx`
- **Fix Applied:** Replaced `text-destructive-foreground` with the defined semantic token `text-text-inverse`.

### 6. [x] Make `LoginButton` session-aware in `Header`
- **File:** `src/shared/components/header/login-button.tsx`
- **Fix Applied:** Added `useSession()` from `next-auth/react` so authenticated users see their `name` / `username` and navigate to `/account`, while guests see `t("login")` and navigate to `/login`.

### 7. [ ] Wire "Add to Cart" in `WishlistItemRow`
- **File:** `src/app/[locale]/(main)/wishlist/_components/wishlist-item-row.tsx`
- **Remaining Task:** Connect the in-stock "Add to Cart" button to the cart mutation/action once the cart module is ready, remove `disabled`, and trigger `toast.success(t("addedToCart"))`.

---

## P2 — Medium (Design System, RTL, Architecture & i18n)

### 8. [x] Replace hardcoded colors with semantic design tokens
- **Files & Fixes Applied:**
  - `src/shared/components/header/nav/nav-menu.tsx`: Replaced `text-pink-200 dark:text-red-950` with `text-text-secondary-faint`.
  - `src/shared/components/footer/subscrition-form.tsx`: Replaced `text-white` and `dark:text-zinc-900` with `text-text-inverse` and `dark:text-text-inverse`.
  - `src/app/[locale]/(main)/wishlist/_components/wishlist-item-row.tsx`: Replaced `text-black` / `fill-black` with `text-text-on-elevated` / `fill-text-on-elevated`.
  - `src/app/[locale]/(auth)/login/_components/login-form.tsx`: Replaced `text-bg-primary` with `text-text-primary`.

### 9. [x] Fix RTL border divider and mobile responsiveness in `Header` & `NavMenu`
- **Files & Fixes Applied:**
  - `src/shared/components/header/header.tsx`: Added `rtl:divide-x-reverse` alongside `divide-x divide-border`.
  - `src/shared/components/header/nav/nav-menu.tsx`: Switched to `min-h-12 flex-wrap gap-x-8 gap-y-2 py-2 lg:gap-15` to prevent horizontal overflow on smaller viewports.

### 10. [x] Fix i18n parity & Arabic grammar in `ar.json`
- **File:** `src/i18n/messages/ar.json`
- **Fixes Applied:**
  - Fixed `"وصل الباقة طازجًا..."` → `"وصلت الباقة طازجة..."` in `home.testimonials.items.one.quote`.
  - Removed orphan `DontHaveAccount` keys in `Login` and `ForgotPassword` so `en.json` and `ar.json` keys match.
- **Remaining:** Localize `alt="Gift boxes"` in `src/app/[locale]/(auth)/layout.tsx`.

### 11. [ ] Refactor `authorizedFetch`, `useWishlist` sync, and route group placement
- **Files:**
  - `src/app/[locale]/account/lib/server/authorized-fetch.ts` → move to `src/shared/lib/server/authorized-fetch.ts`
  - `src/shared/lib/apis/wishlist/use-wishlist.ts` (avoid duplicate guest-sync `useEffect` across `WishlistButton` and `WishlistView`)
  - `src/app/[locale]/account/layout.tsx` & `src/app/[locale]/reviews/` (decide on `(main)` grouping and move `reviews/` out of `app/[locale]/`)

---

## P3 — Low (Cleanup & Formatting)

### 12. [x] Fix arrow RTL & formatting cleanup
- **Files & Fixes Applied:**
  - `src/shared/components/footer/subscrition-form.tsx`: Replaced manual `locale === "en"` arrow check with `<ArrowRight className="h-4 w-4 rtl:rotate-180" />`.
  - `src/auth.ts`: Fixed indentation on the `session` callback.
  - `src/shared/components/header/nav/navbar.tsx`: Removed extra blank lines.
- **Remaining:** Rename `subscrition-form.tsx` / `SubscritionForm` → `subscription-form.tsx` / `SubscriptionForm` across all imports, and update stale paths in `README.md` and `components.json`.

---

## Verification Checklist (Run Locally)
```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```
