# Mentor Change Requests & Action Items (`MENTOR_EDITS.md`)

**Instructions for AI:**  
Review and apply the following edits across the **Rose App** repository in priority order (`P0` → `P3`). Preserve existing behavior and comments unrelated to each change, follow `.prettierrc.json` formatting, and run all verification checks at the end.

---

## P0 — Critical (Build & Type Safety)

### 1. Re-enable TypeScript checking during Next.js builds
- **File:** `next.config.ts`
- **Task:** Remove `typescript: { ignoreBuildErrors: true }` from `nextConfig`.
- **Requirement:** Run `npm run typecheck` and fix any surfaced TypeScript errors before considering the task done.

---

## P1 — High (Broken Routes, Tokens, Theme & Auth UX)

### 2. Fix `/product` vs `/products` route mismatch
- **Files:**
  - `src/shared/components/home/best-selling-section.tsx`
  - `src/app/[locale]/(main)/wishlist/_components/wishlist-view.tsx`
- **Task:** Align navigation targets with `navbar.constant.ts` and `footer.constants.ts` (update `/product` to `/products`, or verify the canonical catalog route and make all links consistent).

### 3. Fix `FooterLinks` to use localized `next-intl` navigation
- **File:** `src/shared/components/footer/footer-links.tsx`
- **Task:** Replace `import Link from "next/link"` with `import { Link } from "@/i18n/navigation"` so locale prefixes (`/en`, `/ar`) are preserved.

### 4. Fix `SonnerProvider` `"system"` theme handling
- **File:** `src/shared/providers/sonner.provider.tsx`
- **Task:** Use `resolvedTheme` (instead of `theme`) from `useTheme()` so Sonner reflects OS dark mode when `defaultTheme="system"` is active.
- **Bonus:** Respect locale direction (`top-right` in LTR, `top-left` in RTL) if appropriate.

### 5. Fix undefined `text-destructive-foreground` token in `WishlistButton`
- **Files:**
  - `src/shared/components/header/wishlist-button.tsx`
  - `globals.css` (if adding `--destructive-foreground` to shadcn compatibility tokens)
- **Task:** Either define `--destructive-foreground` / `--color-destructive-foreground` in `globals.css` or switch the badge text class in `WishlistButton` to an existing semantic token (`text-text-inverse`).

### 6. Make `LoginButton` session-aware in `Header`
- **File:** `src/shared/components/header/login-button.tsx`
- **Task:** Check the user's authentication state (`useSession()` or server prop) and show an Account/Profile link (and/or user menu) when signed in instead of always showing "Login" and routing to `/login`.

### 7. Wire or clearly handle "Add to Cart" in `WishlistItemRow`
- **File:** `src/app/[locale]/(main)/wishlist/_components/wishlist-item-row.tsx`
- **Task:** Connect the "Add to Cart" button to the cart mutation/action (or remove the hardcoded `disabled` attribute once wired, and show a loading/success toast using `wishlist.addedToCart`).

---

## P2 — Medium (Architecture, Design System, i18n & State)

### 8. Replace hardcoded colors with semantic design tokens
- **Files:**
  - `src/shared/components/header/nav/nav-menu.tsx` (`text-pink-200 dark:text-red-950`)
  - `src/shared/components/footer/subscrition-form.tsx` (`text-white`, `dark:text-zinc-900`)
  - `src/app/[locale]/(main)/wishlist/_components/wishlist-item-row.tsx` (`text-black fill-black`)
  - `src/app/[locale]/(auth)/login/_components/login-form.tsx` (`text-bg-primary` → `text-text-primary`)
- **Task:** Replace all hardcoded palette/raw colors and misused background tokens with semantic `--text-*` / `--bg-*` utilities from `globals.css`.

### 9. Fix RTL border divider and mobile responsiveness in `Header` & `NavMenu`
- **Files:**
  - `src/shared/components/header/header.tsx` (`divide-x` → `divide-x rtl:divide-x-reverse` or logical `border-s` / `border-e`)
  - `src/shared/components/header/nav/nav-menu.tsx` (add responsive layout / mobile menu or overflow handling instead of fixed `gap-15`)

### 10. Clean up `useWishlist` guest-to-auth sync & shared `authorizedFetch` location
- **Files:**
  - `src/shared/lib/apis/wishlist/use-wishlist.ts`
  - `src/app/[locale]/account/lib/server/authorized-fetch.ts`
  - `src/shared/lib/actions/wishlist/get-wishlist.action.ts`
- **Tasks:**
  1. Move `authorizedFetch` into `src/shared/lib/server/authorized-fetch.ts` so `wishlist` actions don't import from `app/[locale]/account/`.
  2. Avoid running the guest-merge `useEffect` redundantly across both `WishlistButton` and `WishlistView` (e.g., centralize sync in a single provider or guard properly).

### 11. Align route groups & feature folder placement
- **Files:**
  - `src/app/[locale]/account/layout.tsx`
  - `src/app/[locale]/reviews/`
- **Tasks:**
  1. Confirm whether `/account` should live inside `(main)/` so it shares `Header` and `Footer`.
  2. Move `reviews/` components out of `src/app/[locale]/reviews/` into `src/shared/` or `src/features/reviews/` if it is not a standalone page route.

### 12. Fix i18n parity, hardcoded `alt`, and Arabic grammar
- **Files:**
  - `src/i18n/messages/en.json`
  - `src/i18n/messages/ar.json`
  - `src/app/[locale]/(auth)/layout.tsx`
- **Tasks:**
  1. Remove or sync extra `DontHaveAccount` keys in `ar.json` (`Login`, `ForgotPassword`) so `en.json` and `ar.json` have identical key structures.
  2. Fix Arabic typo in `ar.json` line 57 (`"وصل الباقة طازجًا"` → `"وصلت الباقة طازجة"`).
  3. Localize `alt="Gift boxes"` in `src/app/[locale]/(auth)/layout.tsx`.

---

## P3 — Low (Cleanup & Documentation)

### 13. Rename `SubscritionForm` typo
- **Files:**
  - `src/shared/components/footer/subscrition-form.tsx` → `subscription-form.tsx`
  - `src/shared/components/footer/index.ts` (and any imports)
- **Task:** Rename file and exported component to `SubscriptionForm`, and replace manual `locale === "en"` arrow check with `<ArrowRight className="h-4 w-4 rtl:rotate-180" />`.

### 14. Update `README.md` & `components.json` paths + format codebase
- **Files:** `README.md`, `components.json`, `src/auth.ts`
- **Task:** Update documented paths (`globals.css`, `src/i18n/messages/`) to match the real repo structure, and run Prettier.

---

## Verification Checklist (Run After Applying Edits)
```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```
