"use server";

import { getAuthHeader } from "@/shared/lib/actions/auth-header";
import { toActionResult } from "@/shared/lib/actions/to-action-result";
import { uploadImage } from "@/shared/lib/actions/upload-image";
import type { ActionResult } from "@/shared/lib/types/action-result";
import type { CategoriesQuery, CategoriesResponse, Category } from "./types";

const CATEGORIES_URL = `${process.env.API_URL}/api/categories`;
const NOT_FOUND_STATUS = 404;

type CategoryDetailsResponse = { payload: { category: Category } };

export async function getCategories({ page, limit, search }: CategoriesQuery): Promise<CategoriesResponse> {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (search) params.set("search", search);

  const response = await fetch(`${CATEGORIES_URL}?${params}`, {
    headers: await getAuthHeader(),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Categories request failed (${response.status})`);

  return response.json();
}

export async function getCategory(id: string): Promise<Category | null> {
  const response = await fetch(`${CATEGORIES_URL}/${id}`, {
    headers: await getAuthHeader(),
    cache: "no-store",
  });
  if (response.status === NOT_FOUND_STATUS) return null;
  if (!response.ok) throw new Error(`Category request failed (${response.status})`);

  const { payload }: CategoryDetailsResponse = await response.json();
  return payload.category;
}

export async function createCategory(formData: FormData): Promise<ActionResult> {
  const image = formData.get("image");
  if (!(image instanceof File)) return { isSuccess: false };

  const upload = await uploadImage(image);
  if (!upload.isSuccess) return { isSuccess: false, apiMessage: upload.apiMessage };

  const response = await fetch(CATEGORIES_URL, {
    method: "POST",
    headers: { ...(await getAuthHeader()), "Content-Type": "application/json" },
    body: JSON.stringify({ title: formData.get("title"), image: upload.imageUrl }),
  });
  return toActionResult(response);
}

export async function updateCategory(formData: FormData): Promise<ActionResult> {
  const id = formData.get("id");
  const image = formData.get("image");
  const body: { title: FormDataEntryValue | null; image?: string } = {
    title: formData.get("title"),
  };

  if (image instanceof File) {
    const upload = await uploadImage(image);
    if (!upload.isSuccess) return { isSuccess: false, apiMessage: upload.apiMessage };
    body.image = upload.imageUrl;
  }

  const response = await fetch(`${CATEGORIES_URL}/${id}`, {
    method: "PATCH",
    headers: { ...(await getAuthHeader()), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return toActionResult(response);
}
export async function deleteCategory(id: string): Promise<ActionResult> {
  const response = await fetch(`${CATEGORIES_URL}/${id}`, {
    method: "DELETE",
    headers: await getAuthHeader(),
  });
  return toActionResult(response);
}