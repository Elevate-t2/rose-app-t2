"use client";

import { useTranslations } from "next-intl";
import { useResourceMutation } from "@/shared/hooks/use-resource-mutation";
import { createCategory, deleteCategory, updateCategory } from "../actions";
import { CATEGORIES_QUERY_KEY } from "./use-categories";

export function useCreateCategory(onSuccess?: () => void) {
  const t = useTranslations("DashboardCategories");

  return useResourceMutation({
    action: createCategory,
    queryKey: CATEGORIES_QUERY_KEY,
    successMessage: t("createdToast"),
    fallbackErrorMessage: t("genericError"),
    onSuccess,
  });
}

export function useUpdateCategory(onSuccess?: () => void) {
  const t = useTranslations("DashboardCategories");

  return useResourceMutation({
    action: updateCategory,
    queryKey: CATEGORIES_QUERY_KEY,
    successMessage: t("updatedToast"),
    fallbackErrorMessage: t("genericError"),
    onSuccess,
  });
}

export function useDeleteCategory(onSuccess?: () => void) {
  const t = useTranslations("DashboardCategories");

  return useResourceMutation({
    action: deleteCategory,
    queryKey: CATEGORIES_QUERY_KEY,
    successMessage: t("deletedToast"),
    fallbackErrorMessage: t("genericError"),
    onSuccess,
  });
}