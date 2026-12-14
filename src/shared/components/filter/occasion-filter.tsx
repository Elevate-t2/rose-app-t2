"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";

import { useOccasions } from "@/shared/hooks/product-filter/use-ossasion";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { Button } from "@/shared/ui/button";

type OccasionFilterProps = {
  value: string | null;
  onChange: (occasionId: string | null) => void;
};

export function OccasionFilter({ value, onChange }: OccasionFilterProps) {
  // Translation
  const t = useTranslations("filters.occasion");

  // Query
  const { data: occasions = [], isLoading, isError } = useOccasions();

  if (isLoading) {
    return <p className="text-sm text-text-muted">{t("loading")}</p>;
  }

  if (isError) {
    return <p className="text-sm text-text-danger">{t("error")}</p>;
  }

  // Nothing to filter by
  if (occasions.length === 0) return null;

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

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
        {occasions.map((occasion) => {
          const isSelected = value === occasion.id;

          return (
            <Button
              key={occasion.id}
              variant="ghost"
              onClick={() => onChange(isSelected ? null : occasion.id)}
              className={cn(
                "relative aspect-[4/3] h-auto w-full overflow-hidden rounded-xl p-0",
                isSelected ? "shadow-lg shadow-bg-primary/50" : "shadow-sm hover:shadow-none"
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
    </section>
  );
}
