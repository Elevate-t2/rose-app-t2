"use client";

import { useEffect, useMemo, useRef } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import { useOccasions } from "@/shared/hooks/product-filter/use-ossasion";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { useTranslations } from "next-intl";

type OccasionFilterProps = {
  value: string | null;
  onChange: (occasionId: string | null) => void;
};

export function OccasionFilter({ value, onChange }: OccasionFilterProps) {
  const t = useTranslations("filters.occasion");
  const observerTarget = useRef<HTMLDivElement>(null);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useOccasions();

  const occasions = useMemo(() => {
    return data?.pages.flatMap((page) => page.payload?.data ?? []) ?? [];
  }, [data]);

  useEffect(() => {
    const target = observerTarget.current;

    if (!target || !hasNextPage || isFetchingNextPage) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return <p className="text-sm text-text-muted">{t("loading")}</p>;
  }

  if (isError) {
    return <p className="text-sm text-text-danger">{t("error")}</p>;
  }

  return (
    <section className="space-y-3 border-b border-border-plain pb-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-plain">{t("title")}</h3>

        {value && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange(null)}
            className="h-auto gap-1 px-1 py-0.5 text-sm font-normal text-text-danger hover:bg-transparent hover:opacity-80"
          >
            <X size={14} />
            {t("reset")}
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {occasions.map((occasion) => {
          const isSelected = value === occasion.id;

          return (
            <Button
              key={occasion.id}
              variant="ghost"
              onClick={() => onChange(isSelected ? null : occasion.id)}
              className={cn(
                "relative aspect-[4/3] h-auto w-full overflow-hidden rounded-xl p-0",
                isSelected
                  ? "shadow-lg shadow-bg-primary/50"
                  : "shadow-sm hover:shadow-none"
              )}
            >
              {occasion.image && (
                <Image
                  src={occasion.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              )}

              <span className="absolute inset-0 bg-bg-overlay" />

              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center whitespace-normal px-2 text-center text-base font-normal text-text-inverse dark:text-text-plain",
                  isSelected && "font-semibold"
                )}
              >
                {occasion.title}
              </span>
            </Button>
          );
        })}
      </div>

      {hasNextPage && (
        <div
          ref={observerTarget}
          className="py-2 text-center text-sm text-text-muted"
        >
          {isFetchingNextPage ? t("loadingMore") : ""}
        </div>
      )}
    </section>
  );
}