"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ResourceColumn, ResourceRowAction } from "@/shared/ui/resource-table";
import type { Category } from "../types";

export const buildCategoryEditHref = (category: Category) => `/dashboard/categories/${category.id}/edit`;

export function useCategoryTableConfig(onDelete: (category: Category) => void) {
  const t = useTranslations("DashboardCategories");

  const columns: ResourceColumn<Category>[] = [
    { key: "title", header: t("nameColumn"), render: (category) => <span className="font-semibold">{category.title}</span> },
    { key: "products", header: t("productsColumn"), render: (category) => t("productsCount", { count: category._count.products }) },
  ];

  const actions: ResourceRowAction<Category>[] = [
    { label: t("editAction"), icon: Pencil, tone: "edit", href: buildCategoryEditHref },
    {
      label: t("deleteAction"),
      icon: Trash2,
      tone: "delete",
      onSelect: onDelete,
      isDisabled: (category) => category.immutable,
    },
  ];

  return { columns, actions };
}