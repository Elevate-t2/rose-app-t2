"use server";

import { revalidatePath } from "next/cache";
import { authorizedFetch } from "@/app/[locale]/(main)/account/lib/server/authorized-fetch";
import { WISHLIST_ENDPOINTS } from "@/shared/lib/apis/wishlist/wishlist.endpoint";

const API_URL = process.env.API_URL;

export async function removeWishlistAction(
  id: string
): Promise<{ success: true; data: unknown } | { success: false; error: string }> {
  if (!API_URL) {
    return { success: false, error: "API URL is not configured" };
  }

  const result = await authorizedFetch<unknown>(
    WISHLIST_ENDPOINTS.DELETE_ITEM(id),
    { method: "DELETE" }
  );

  if (!result.ok) {
    return { success: false, error: result.code };
  }

  revalidatePath("/", "layout");
  return { success: true, data: result.data };
}
