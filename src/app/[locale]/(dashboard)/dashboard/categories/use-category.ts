// src/features/categories/use-category.ts
"use client";

import { useMutation, useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createCategory,
  getCategories,
  getCategory,
  deleteCategory,
  updateCategory,
} from "./actions";
import type { ActionResult, CategoriesResponse, Category } from "./types";

const KEY = ["categories"];

export function useCategories(page: number, search: string) {
  return useQuery<CategoriesResponse>({
    queryKey: [...KEY, page, search],
    queryFn: () => getCategories({ page, limit: 10, search }),
    placeholderData: keepPreviousData,
  });
}

export function useCategory(id: string) {
  return useQuery<Category | null>({
    queryKey: [...KEY, "detail", id],
    queryFn: () => getCategory(id),
    enabled: !!id,
  });
}

function useCategoryMutation<TVars>(fn: (v: TVars) => Promise<ActionResult>, onDone?: () => void) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
  onSuccess: async (res) => {
  if (res.success) {
    toast.success(res.message);
    await qc.invalidateQueries({ queryKey: KEY });
    onDone?.();
  } else toast.error(res.message);
},
    onError: () => toast.error("Something went wrong"),
  });
}

export const useCreateCategory = (onDone?: () => void) =>
  useCategoryMutation((fd: FormData) => createCategory(fd), onDone);

export const useUpdateCategory = (onDone?: () => void) =>
  useCategoryMutation(
    (v: { id: string; data: { title: string } }) => updateCategory(v.id, v.data),
    onDone,
  );
export const useDeleteCategory = (onDone?: () => void) =>
  useCategoryMutation((id: string) => deleteCategory(id), onDone);