"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { GALLERY_MAX_DOTS } from "@/shared/lib/constants/product-images.constant";
import type { ViewerSource } from "@/shared/lib/types/dashboard/product-images";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

interface GalleryFooterProps {
  sources: ViewerSource[];
  currentIndex: number;
  onSelect: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}

const ARROW_CLASS_NAME =
  "grid size-8.75 place-items-center rounded-full border border-viewer-arrow-border transition-colors hover:bg-viewer-arrow-border/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-field-border-focus";

// Footer: dots (or a "3 / 12" counter above 8 images) at the start, previous/next at the end.
export function GalleryFooter({
  sources,
  currentIndex,
  onSelect,
  onPrevious,
  onNext,
}: GalleryFooterProps) {
  // Translation
  const t = useTranslations("dashboard.productImages");

  // Variables
  const total = sources.length;
  const hasDots = total <= GALLERY_MAX_DOTS;

  return (
    <div className="flex h-8.75 items-center justify-between gap-4">
      {/* Position */}
      {hasDots ? (
        <div className="flex items-center gap-2.5 px-1.5">
          {sources.map((source, index) => {
            const isActive = index === currentIndex;

            return (
              <button
                key={source.id}
                type="button"
                aria-label={t("goToImage", { n: index + 1 })}
                aria-current={isActive ? "true" : undefined}
                onClick={() => onSelect(index)}
                className={cn(
                  "size-3.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-field-border-focus",
                  isActive ? "bg-viewer-dot-active" : "bg-viewer-dot"
                )}
              />
            );
          })}
        </div>
      ) : (
        <p aria-live="polite" className="px-1.5 text-sm leading-none text-field-label tabular-nums">
          {t("counter", { current: currentIndex + 1, total })}
        </p>
      )}

      {/* Previous / next (chevrons mirror in RTL) */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label={t("previous")}
          onClick={onPrevious}
          className={ARROW_CLASS_NAME}
        >
          <ChevronLeft
            aria-hidden="true"
            className="size-6.25 text-viewer-arrow-previous rtl:-scale-x-100"
            strokeWidth={2}
          />
        </button>

        <button type="button" aria-label={t("next")} onClick={onNext} className={ARROW_CLASS_NAME}>
          <ChevronRight
            aria-hidden="true"
            className="size-6.25 text-viewer-arrow rtl:-scale-x-100"
            strokeWidth={2}
          />
        </button>
      </div>
    </div>
  );
}
