"use client";

import Image from "next/image";
import { CalendarDays, Pencil, Plus, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import {
  useDeleteOccasionMutation,
  useOccasionErrorMessage,
} from "@/shared/lib/apis/dashboard/occasions/use-occasions-mutations";
import type {
  OccasionErrorCode,
  OccasionsListData,
} from "@/shared/lib/types/dashboard/occasions";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { PaginationControls } from "@/shared/ui/pagination";
import type { Occasion } from "@/types/product";
import { DeleteOccasionDialog } from "./delete-occasion-dialog";
import { OccasionsEmptyState, OccasionsErrorState } from "./occasions-states";

const SEARCH_DEBOUNCE_MS = 350;

interface OccasionsListViewProps {
  initialData: OccasionsListData | null;
  initialSearch: string;
  initialError: { code: OccasionErrorCode; message?: string } | null;
}

export function OccasionsListView({
  initialData,
  initialSearch,
  initialError,
}: OccasionsListViewProps) {
  const t = useTranslations("dashboard.occasions");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchValue, setSearchValue] = useState(initialSearch);
  const [occasionToDelete, setOccasionToDelete] = useState<Occasion | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const deleteMutation = useDeleteOccasionMutation();
  const getErrorMessage = useOccasionErrorMessage();

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const commitSearchParam = useCallback(
    (nextSearch: string) => {
      const trimmed = nextSearch.trim();
      const params = new URLSearchParams(searchParams.toString());

      if (trimmed) {
        params.set("search", trimmed);
      } else {
        params.delete("search");
      }
      params.set("page", "1");

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  function handleSearchChange(nextValue: string): void {
    setSearchValue(nextValue);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      commitSearchParam(nextValue);
    }, SEARCH_DEBOUNCE_MS);
  }

  function handleClearSearch(): void {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    setSearchValue("");
    commitSearchParam("");
  }

  function handleOpenDeleteDialog(occasion: Occasion): void {
    setDeleteError(null);
    setOccasionToDelete(occasion);
  }

  function handleDeleteDialogOpenChange(open: boolean): void {
    if (!open && !deleteMutation.isPending) {
      setOccasionToDelete(null);
      setDeleteError(null);
    }
  }

  function handleConfirmDelete(): void {
    if (!occasionToDelete || deleteMutation.isPending) return;

    setDeleteError(null);
    deleteMutation.mutate(occasionToDelete.id, {
      onSuccess: () => {
        setOccasionToDelete(null);
        setDeleteError(null);
      },
      onError: (error) => {
        setDeleteError(getErrorMessage(error));
      },
    });
  }

  function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "-";

    return new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
    }).format(date);
  }

  const occasions = initialData?.data ?? [];
  const metadata = initialData?.metadata;
  const hasSearch = Boolean(initialSearch.trim());
  const errorText = initialError
    ? initialError.message || t(`errors.${initialError.code}`)
    : null;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-text-plain">{t("title")}</h1>
            {metadata && !initialError && (
              <Badge variant="subtle">{t("totalCount", { count: metadata.total })}</Badge>
            )}
          </div>
          <p className="text-sm text-text-soft">{t("subtitle")}</p>
        </div>

        <Button asChild variant="primary">
          <Link href="/dashboard/occasions/new">
            <Plus aria-hidden="true" />
            <span>{t("addButton")}</span>
          </Link>
        </Button>
      </div>

      <div className="max-w-sm">
        <Input
          type="search"
          value={searchValue}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchAriaLabel")}
        />
      </div>

      {errorText ? (
        <OccasionsErrorState message={errorText} onRetry={() => router.refresh()} />
      ) : occasions.length === 0 ? (
        <OccasionsEmptyState hasSearch={hasSearch} onClearSearch={handleClearSearch} />
      ) : (
        <>
          {/* Desktop & Tablet Table */}
          <div className="hidden overflow-hidden rounded-xl border border-border bg-bg-plain md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-start text-sm">
                <thead className="border-b border-border bg-bg-muted/60 text-xs font-semibold uppercase tracking-wide text-text-soft">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 text-start">
                      {t("table.image")}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-start">
                      {t("table.title")}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-start">
                      {t("table.description")}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-start">
                      {t("table.updatedAt")}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-end">
                      {t("table.actions")}
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {occasions.map((occasion) => (
                    <tr
                      key={occasion.id}
                      className="transition-colors hover:bg-bg-subtle/70"
                    >
                      <td className="px-4 py-3">
                        <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-bg-muted">
                          {occasion.image ? (
                            <Image
                              src={occasion.image}
                              alt={occasion.title}
                              fill
                              unoptimized
                              sizes="48px"
                              className="object-cover"
                            />
                          ) : (
                            <CalendarDays
                              className="size-5 text-text-muted"
                              aria-label={t("table.noImage")}
                            />
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-text-plain">
                            {occasion.title}
                          </span>
                          {occasion.immutable && (
                            <Badge variant="secondary">{t("table.immutableBadge")}</Badge>
                          )}
                        </div>
                      </td>

                      <td className="max-w-md px-4 py-3 text-text-default">
                        <p className="line-clamp-2">
                          {occasion.description?.trim() || (
                            <span className="text-text-muted">{t("table.noDescription")}</span>
                          )}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3 text-text-soft">
                        {formatDate(occasion.updatedAt)}
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Button asChild variant="outline" size="sm">
                            <Link
                              href={`/dashboard/occasions/${occasion.id}/edit`}
                              aria-label={t("actions.editAria", { title: occasion.title })}
                            >
                              <Pencil aria-hidden="true" />
                              <span>{t("actions.edit")}</span>
                            </Link>
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            aria-label={t("actions.deleteAria", { title: occasion.title })}
                            onClick={() => handleOpenDeleteDialog(occasion)}
                            className="text-text-danger hover:bg-bg-danger-fade hover:text-text-danger"
                          >
                            <Trash2 aria-hidden="true" />
                            <span>{t("actions.delete")}</span>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card List */}
          <ul className="space-y-3 md:hidden">
            {occasions.map((occasion) => (
              <li
                key={occasion.id}
                className="rounded-xl border border-border bg-bg-plain p-4 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-bg-muted">
                    {occasion.image ? (
                      <Image
                        src={occasion.image}
                        alt={occasion.title}
                        fill
                        unoptimized
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <CalendarDays
                        className="size-5 text-text-muted"
                        aria-label={t("table.noImage")}
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-base font-semibold text-text-plain">
                        {occasion.title}
                      </h2>
                      {occasion.immutable && (
                        <Badge variant="secondary">{t("table.immutableBadge")}</Badge>
                      )}
                    </div>

                    <p className="line-clamp-2 text-sm text-text-default">
                      {occasion.description?.trim() || (
                        <span className="text-text-muted">{t("table.noDescription")}</span>
                      )}
                    </p>

                    <p className="text-xs text-text-soft">{formatDate(occasion.updatedAt)}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
                  <Button asChild variant="outline" size="sm" className="flex-1">
                    <Link href={`/dashboard/occasions/${occasion.id}/edit`}>
                      <Pencil aria-hidden="true" />
                      <span>{t("actions.edit")}</span>
                    </Link>
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenDeleteDialog(occasion)}
                    className="flex-1 text-text-danger hover:bg-bg-danger-fade hover:text-text-danger"
                  >
                    <Trash2 aria-hidden="true" />
                    <span>{t("actions.delete")}</span>
                  </Button>
                </div>
              </li>
            ))}
          </ul>

          {metadata && (
            <Suspense fallback={null}>
              <PaginationControls
                totalItems={metadata.total}
                defaultLimit={metadata.limit}
                className="pt-2"
              />
            </Suspense>
          )}
        </>
      )}

      <DeleteOccasionDialog
        occasion={occasionToDelete}
        isDeleting={deleteMutation.isPending}
        errorMessage={deleteError}
        onOpenChange={handleDeleteDialogOpenChange}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
