"use server";

import { authorizedFetch } from "@/app/[locale]/(main)/account/lib/server/authorized-fetch";
import { WISHLIST_ENDPOINTS } from "@/shared/lib/apis/wishlist/wishlist.endpoint";
import type { WishlistItem } from "@/shared/lib/types/wishlist/wishlist";

const API_URL = process.env.API_URL;

export async function getWishlistAction(): Promise<
  { success: true; data: WishlistItem[] } | { success: false; error: string }
> {
  if (!API_URL) {
    return { success: false, error: "API URL is not configured" };
  }

  const result = await authorizedFetch<{ wishlistItems: WishlistItem[] }>(
    WISHLIST_ENDPOINTS.GET_ALL
  );

  if (!result.ok) {
    return { success: false, error: result.code };
  }

  return { success: true, data: result.data?.wishlistItems ?? [] };
}
