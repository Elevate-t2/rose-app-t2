"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Suspense, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useListUrlState } from "@/shared/hooks/use-list-url-state";
import { ConfirmDeleteDialog } from "@/shared/ui/confirm-delete-dialog";
import { PaginationControls } from "@/shared/ui/pagination";
import { ResourceTable } from "@/shared/ui/resource-table";
import { SearchInput } from "@/shared/ui/search-input";
import { useCategories } from "../hooks/use-categories";
import { useDeleteCategory } from "../hooks/use-category-mutations";
import { useCategoryTableConfig } from "../hooks/use-category-table-config";
import type { Category } from "../types";

export function CategoriesList() {
  // Translation
  const t = useTranslations("DashboardCategories");

  // State
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);

  // Query
  const { page, search, setSearch } = useListUrlState();
  const { data, isLoading, isError, error } = useCategories({ page, search });

  // Mutation
  const { mutate: deleteCategory, isPending: isDeleting } = useDeleteCategory(() =>
    setCategoryToDelete(null)
  );

  // Custom hooks
  const { columns, actions } = useCategoryTableConfig(setCategoryToDelete);

  // Variables
  const categories = data?.payload.data ?? [];
  const metadata = data?.payload.metadata;

  // Functions
  const handleConfirmDelete = () => {
    if (categoryToDelete) deleteCategory(categoryToDelete.id);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-background p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold sm:text-lg">{t("listTitle")}</h2>
          <Link
            href="/dashboard/categories/new"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-red-800 text-primary-foreground hover:bg-primary/90 h-9 px-3 sm:px-4"
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">{t("addButton")}</span>
            <span className="sr-only sm:hidden">{t("addButton")}</span>
          </Link>
        </div>

        <div className="mb-4">
          <SearchInput
            defaultValue={search}
            placeholder={t("searchPlaceholder")}
            onSearch={setSearch}
          />
        </div>

        <ResourceTable
          columns={columns}
          rows={categories}
          actions={actions}
          actionsMenuLabel={t("actionsMenuLabel")}
          isLoading={isLoading}
          loadingLabel={t("loading")}
          emptyLabel={t("emptyList")}
          errorMessage={isError ? error.message : undefined}
        />
      </div>

      {metadata && (
        <Suspense>
          <PaginationControls
            totalItems={metadata.totalPages * metadata.limit}
            defaultLimit={metadata.limit}
          />
        </Suspense>
      )}

      <ConfirmDeleteDialog
        isOpen={categoryToDelete !== null}
        isPending={isDeleting}
        title={t("deleteTitle")}
        description={t("deleteDescription", { name: categoryToDelete?.title ?? "" })}
        cancelLabel={t("deleteCancel")}
        confirmLabel={t("deleteConfirm")}
        pendingLabel={t("deleting")}
        onConfirm={handleConfirmDelete}
        onClose={() => setCategoryToDelete(null)}
      />
    </div>
  );
}