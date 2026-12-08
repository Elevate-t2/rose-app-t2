# Project Code Review Roles (`REVIEW_ROLES.md`)

This document defines the **review roles**, responsibilities, and evaluation criteria used to audit the **Rose App** codebase (Next.js 16, React 19, TypeScript, Tailwind CSS v4, `next-intl`, NextAuth, TanStack React Query).

---

## Role 1: Next.js 16 & Architecture Lead
**Focus:** App Router structure, route groups, Server/Client boundaries, configuration, and build integrity.

### Checklist
- [ ] Verify `next.config.ts` does not suppress TypeScript or ESLint errors (`ignoreBuildErrors`, etc.).
- [ ] Verify route groups (`(main)`, `(auth)`, etc.) consistently wrap pages that share layouts (e.g., `Header` / `Footer`).
- [ ] Ensure feature modules (e.g., `reviews`, `account`, `wishlist`) are not misplaced inside route folders when they are shared components.
- [ ] Verify `src/proxy.ts` (Next.js 16 middleware) and `src/i18n/request.ts` align with Next.js 16 conventions and `AGENTS.md`.
- [ ] Check that `README.md`, `components.json`, and `tsconfig.json` paths match actual file locations.
- [ ] Verify all internal navigation links (`<Link href="...">`, `router.push(...)`) point to valid, consistent routes.

---

## Role 2: TypeScript & Code Quality Reviewer
**Focus:** Type safety, formatting, naming consistency, clean code, and maintainability.

### Checklist
- [ ] Ensure strict TypeScript (`strict: true`) is respected across all files without `any` or unsafe casts.
- [ ] Check for spelling mistakes in file names, exported symbols, and translation keys.
- [ ] Verify consistent formatting (Prettier rules in `.prettierrc.json`: 2-space indent, semicolons, double quotes, 100-char print width).
- [ ] Look for duplicated logic, dead code, or unused/stubbed UI controls.
- [ ] Ensure error handling is explicit and consistent across API utilities and Server Actions.

---

## Role 3: Authentication & Security Reviewer
**Focus:** NextAuth configuration, token handling, server-side authorization, and environment safety.

### Checklist
- [ ] Review `src/auth.ts`, `src/auth.config.ts`, and `src/app/api/auth/[...nextauth]/route.ts`.
- [ ] Verify sensitive tokens (`accessToken`, `NEXTAUTH_SECRET`, `API_URL`) stay server-only and are never leaked to client session objects or browser bundles.
- [ ] Audit `authorizedFetch` and Server Actions for proper `401` / unauthenticated / `notConfigured` handling.
- [ ] Check protected routes (e.g., `/account`, `/wishlist`) for consistent server-side auth guards and redirects.

---

## Role 4: Internationalization (i18n) & RTL/LTR Reviewer
**Focus:** `next-intl` usage, translation parity (`en.json` vs `ar.json`), and RTL layout correctness.

### Checklist
- [ ] Verify all links use `@/i18n/navigation` (`Link`, `useRouter`) rather than `next/link` or `next/navigation` for localized routes.
- [ ] Compare `src/i18n/messages/en.json` and `src/i18n/messages/ar.json` for missing/extra keys, consistent namespace casing, and accurate Arabic grammar.
- [ ] Check for hardcoded user-facing strings or `alt` attributes that bypass `useTranslations` / `getTranslations`.
- [ ] Verify CSS and Tailwind classes support both LTR and RTL (`start`/`end`, `rtl:rotate-180`, `divide-x` vs logical borders).

---

## Role 5: UI/UX, Design System & Accessibility Reviewer
**Focus:** Tailwind v4 semantic tokens, dark/light/system theme support, responsiveness, and a11y.

### Checklist
- [ ] Ensure components use semantic tokens from `globals.css` (`bg-bg-primary`, `text-text-plain`, `border-border`, etc.) instead of hardcoded colors (`text-white`, `text-black`, `dark:text-zinc-900`, `text-pink-200`, `dark:text-red-950`).
- [ ] Verify every referenced Tailwind token (e.g., `text-destructive-foreground`) actually exists in `@theme inline` inside `globals.css`.
- [ ] Verify `next-themes` integrations use `resolvedTheme` when mapping `"system"` mode to third-party libraries (e.g., Sonner).
- [ ] Check responsive behavior (mobile/tablet/desktop) on navigation menus, headers, and grids.
- [ ] Check interactive elements for `aria-label`, keyboard accessibility, and no permanently disabled/broken primary CTAs.

---

## Role 6: State Management & Data Fetching Reviewer
**Focus:** TanStack React Query, Server Actions, caching, and guest-to-auth state synchronization.

### Checklist
- [ ] Audit React Query keys, invalidation, and `initialData` hydration patterns.
- [ ] Check for shared module-level mutable flags (e.g., `let isSyncing...`) or duplicate hook instances triggering redundant fetches/effects.
- [ ] Verify server-side `fetch` caching (`next: { revalidate }` vs `cache: "no-store"`) matches data freshness requirements.
- [ ] Ensure mutations handle loading, optimistic/invalidation updates, and error states cleanly.

---

## Severity Definitions
- **Critical:** Breaks builds/types, exposes security/auth gaps, or breaks core user flows.
- **High:** Causes broken navigation, missing/broken styling tokens, or major UX/i18n bugs.
- **Medium:** Architectural inconsistency, suboptimal data fetching, or maintainability debt.
- **Low:** Minor naming typos, formatting drift, or documentation mismatches.
