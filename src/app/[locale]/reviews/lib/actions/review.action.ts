"use server";

import { revalidatePath } from "next/cache";

import { authorizedFetch } from "@/app/[locale]/(main)/account/lib/server/authorized-fetch";
import type { ActionResult } from "@/app/[locale]/(main)/account/lib/types/account";
import { getReviews } from "../server/get-reviews";
import type { AddReviewBody, GetReviewsParams, ReviewsResult } from "../types/review";

const REVIEWS_PATH = "/api/reviews";

// The product details page shows the average rating and the ratings count.
// They come from the product fetch, which Next caches for 60s.
const PRODUCT_PAGE_PATH = "/[locale]/product/[id]";

export async function addReviewAction(body: AddReviewBody): Promise<ActionResult> {
  const result = await authorizedFetch<undefined>(REVIEWS_PATH, {
    method: "POST",
    body: JSON.stringify(body),
  });

  if (!result.ok) return result;

  // Clear the cached product data so the new average and count show up.
  revalidatePath(PRODUCT_PAGE_PATH, "page");

  return { ok: true };
}

// Reads one more page of reviews for the "Load more" button.
// getReviews is server-only, so the browser reaches it through this action.
export async function getReviewsPageAction(params: GetReviewsParams): Promise<ReviewsResult> {
  return getReviews(params);
}
