"use client";

import { useTranslations } from "next-intl";
import * as React from "react";

import { Button } from "@/shared/ui/button";
import { getReviewsPageAction } from "../lib/actions/review.action";
import type { Review } from "../lib/types/review";
import { ReviewItem } from "./review-item";

type ReviewsListProps = {
  productId: string;
  initialReviews: Review[];
  totalPages: number;
};

export function ReviewsList({ productId, initialReviews, totalPages }: ReviewsListProps) {
  // Translation
  const t = useTranslations("reviews");

  // State
  const [reviews, setReviews] = React.useState<Review[]>(initialReviews);
  const [page, setPage] = React.useState(1);
  const [isLoadingMore, setIsLoadingMore] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  // Variables
  const hasMore = page < totalPages;

  // Functions
  async function loadMore(): Promise<void> {
    setIsLoadingMore(true);
    setHasError(false);

    const nextPage = page + 1;
    const result = await getReviewsPageAction({ productId, page: nextPage });

    if (result.ok) {
      // Skip reviews we already have (a new review can shift the pages).
      setReviews((current) => {
        const knownIds = new Set(current.map((review) => review.id));
        return [...current, ...result.payload.data.filter((review) => !knownIds.has(review.id))];
      });
      setPage(nextPage);
    } else {
      setHasError(true);
    }

    setIsLoadingMore(false);
  }

  if (reviews.length === 0) {
    return <p className="py-8 text-center text-sm text-text-muted">{t("empty")}</p>;
  }

  return (
    <div>
      <div className="max-h-90 overflow-y-auto pe-4">
        {reviews.map((review) => (
          <ReviewItem key={review.id} review={review} />
        ))}
      </div>

      {hasError && (
        <p role="alert" className="pt-3 text-center text-sm text-text-danger">
          {t("loadMoreError")}
        </p>
      )}

      {hasMore && (
        <Button type="button" loading={isLoadingMore} onClick={loadMore} className="mt-4 w-full">
          {t("loadMore")}
        </Button>
      )}
    </div>
  );
}
