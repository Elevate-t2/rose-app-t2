import type { CategoryFormValues } from "./types";

export function buildCategoryFormData({ title, image }: CategoryFormValues): FormData {
  const formData = new FormData();
  formData.append("title", title);
  if (image) formData.append("image", image);
  return formData;
}