"use client";

import { AlertCircle, ArrowLeft, CalendarDays, Plus, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

export function OccasionsLoadingSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-40 animate-pulse rounded-lg bg-bg-soft" />
          <div className="h-4 w-72 max-w-full animate-pulse rounded bg-bg-soft" />
        </div>
        <div className="h-10 w-36 animate-pulse rounded-lg bg-bg-soft" />
      </div>

      <div className="h-11 w-full max-w-sm animate-pulse rounded-xl bg-bg-soft" />

      <div className="overflow-hidden rounded-xl border border-border bg-bg-plain">
        <div className="divide-y divide-border">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center justify-between gap-4 p-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <div className="size-12 shrink-0 animate-pulse rounded-lg bg-bg-soft" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="h-4 w-36 animate-pulse rounded bg-bg-soft" />
                  <div className="h-3.5 w-64 max-w-full animate-pulse rounded bg-bg-soft" />
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <div className="h-8 w-16 animate-pulse rounded-lg bg-bg-soft" />
                <div className="h-8 w-16 animate-pulse rounded-lg bg-bg-soft" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface OccasionsEmptyStateProps {
  hasSearch: boolean;
  onClearSearch: () => void;
}

export function OccasionsEmptyState({
  hasSearch,
  onClearSearch,
}: OccasionsEmptyStateProps) {
  const t = useTranslations("dashboard.occasions");

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-bg-plain px-6 py-14 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-bg-muted">
        <CalendarDays className="size-8 text-text-soft" aria-hidden="true" />
      </div>

      <h2 className="text-lg font-semibold text-text-plain">
        {hasSearch ? t("states.emptySearchTitle") : t("states.emptyTitle")}
      </h2>

      <p className="mt-1.5 max-w-md text-sm text-text-soft">
        {hasSearch ? t("states.emptySearchDescription") : t("states.emptyDescription")}
      </p>

      <div className="mt-6">
        {hasSearch ? (
          <Button type="button" variant="outline" onClick={onClearSearch}>
            {t("actions.clearSearch")}
          </Button>
        ) : (
          <Button asChild variant="primary">
            <Link href="/dashboard/occasions/new">
              <Plus aria-hidden="true" />
              <span>{t("addButton")}</span>
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

interface OccasionsErrorStateProps {
  message: string;
  onRetry?: () => void;
  showBackLink?: boolean;
}

export function OccasionsErrorState({
  message,
  onRetry,
  showBackLink = false,
}: OccasionsErrorStateProps) {
  const t = useTranslations("dashboard.occasions");
  const router = useRouter();

  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-xl border border-border-danger-faint bg-bg-plain px-6 py-14 text-center"
    >
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-bg-danger-fade">
        <AlertCircle className="size-8 text-text-danger" aria-hidden="true" />
      </div>

      <h2 className="text-lg font-semibold text-text-plain">{t("states.errorTitle")}</h2>
      <p className="mt-1.5 max-w-md text-sm text-text-danger">{message}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {showBackLink && (
          <Button asChild variant="subtle">
            <Link href="/dashboard/occasions">
              <ArrowLeft className="rtl:rotate-180" aria-hidden="true" />
              <span>{t("actions.backToList")}</span>
            </Link>
          </Button>
        )}

        <Button
          type="button"
          variant="outline"
          onClick={() => (onRetry ? onRetry() : router.refresh())}
        >
          <RotateCcw aria-hidden="true" />
          <span>{t("actions.retry")}</span>
        </Button>
      </div>
    </div>
  );
}

export function OccasionNotFoundState() {
  const t = useTranslations("dashboard.occasions");

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-bg-plain px-6 py-14 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-bg-muted">
        <CalendarDays className="size-8 text-text-soft" aria-hidden="true" />
      </div>

      <h1 className="text-lg font-semibold text-text-plain">{t("states.notFoundTitle")}</h1>
      <p className="mt-1.5 max-w-md text-sm text-text-soft">{t("states.notFoundDescription")}</p>

      <Button asChild variant="primary" className="mt-6">
        <Link href="/dashboard/occasions">
          <ArrowLeft className="rtl:rotate-180" aria-hidden="true" />
          <span>{t("actions.backToList")}</span>
        </Link>
      </Button>
    </div>
  );
}
