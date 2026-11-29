"use client";

import { ArrowLeft, FolderHeart, User } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

export function WishlistLoadingSkeleton() {
  return (
    <ul className="divide-y divide-border-subtle/80 border-b border-border-subtle">
      {Array.from({ length: 3 }).map((_, i) => (
        <li
          key={i}
          className="flex items-stretch justify-between gap-4 py-5 sm:gap-6"
        >
          <div className="relative h-[140px] w-[117px] shrink-0 animate-pulse rounded-xl bg-bg-soft" />

          <div className="flex flex-1 flex-col justify-between space-y-2 py-1">
            <div className="space-y-2">
              <div className="h-3.5 w-16 animate-pulse rounded bg-bg-soft" />
              <div className="h-5 w-56 max-w-full animate-pulse rounded bg-bg-soft" />
              <div className="h-4 w-28 animate-pulse rounded bg-bg-soft" />
            </div>
            <div className="h-6 w-36 animate-pulse rounded bg-bg-soft" />
          </div>

          <div className="flex shrink-0 flex-col items-end justify-between py-1">
            <div className="size-9 animate-pulse rounded-lg bg-bg-soft" />
            <div className="h-9 w-28 animate-pulse rounded-lg bg-bg-soft" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function WishlistEmptyState({
  onContinueShopping,
}: {
  onContinueShopping: () => void;
}) {
  const t = useTranslations("wishlist");

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-bg-muted">
        <FolderHeart className="size-10 text-text-soft" strokeWidth={1.5} />
      </div>
      <h2 className="mb-2 text-xl font-bold text-text-plain">{t("empty")}</h2>
      <p className="mb-6 max-w-sm text-sm text-text-soft">
        {t("emptyDescription")}
      </p>
      <Button
        variant="primary"
        className="flex h-10 items-center gap-2 rounded-lg bg-bg-primary px-5 text-sm font-medium text-text-inverse hover:bg-bg-primary-saturated"
        onClick={onContinueShopping}
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
        {t("continueShopping")}
      </Button>
    </div>
  );
}

export function WishlistGuestState({
  onLogin,
  onContinueShopping,
}: {
  onLogin: () => void;
  onContinueShopping: () => void;
}) {
  const t = useTranslations("wishlist");

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-bg-muted">
        <User className="size-10 text-text-soft" strokeWidth={1.5} />
      </div>
      <h2 className="mb-2 text-xl font-bold text-text-plain">
        {t("needLogin")}
      </h2>
      <p className="mb-6 max-w-sm text-sm text-text-soft">
        {t("needLoginDescription")}
      </p>
      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          className="h-10 rounded-lg bg-bg-primary px-6 text-sm font-medium text-text-inverse hover:bg-bg-primary-saturated"
          onClick={onLogin}
        >
          {t("loginCta")}
        </Button>
        <Button
          variant="subtle"
          className="h-10 rounded-lg border border-border-soft bg-bg-muted px-5 text-sm font-medium text-text-plain hover:bg-bg-soft"
          onClick={onContinueShopping}
        >
          {t("continueShopping")}
        </Button>
      </div>
    </div>
  );
}

export function WishlistErrorState({ onRetry }: { onRetry: () => void }) {
  const t = useTranslations("wishlist");

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <p className="text-sm font-medium text-text-danger">{t("error")}</p>
      <Button variant="outline" onClick={onRetry}>
        {t("retry")}
      </Button>
    </div>
  );
}
