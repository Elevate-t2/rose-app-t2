"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { useObjectUrl } from "@/shared/hooks/product-images/use-object-url";
import type { ViewerSource } from "@/shared/lib/types/dashboard/product-images";
import { shouldSkipImageOptimization } from "@/shared/lib/utils/product-images.util";

interface ViewerImageAreaProps {
  /** Render with `key={source.id}` so a failure never carries over to another image. */
  source: ViewerSource | null;
}

// 789 x 480 image area. Shows the image fitted inside, or a failure message in the same space.
export function ViewerImageArea({ source }: ViewerImageAreaProps) {
  // Translation
  const t = useTranslations("dashboard.productImages");

  // State
  const [isFailed, setIsFailed] = useState(false);

  // Hooks
  const fileUrl = useObjectUrl(source && "file" in source ? source.file : null);

  // Variables
  const src = source ? ("file" in source ? fileUrl : source.url) : null;
  const isUnavailable = !source || isFailed;

  return (
    <div className="relative aspect-789/480 w-full overflow-hidden rounded-md border border-viewer-hairline">
      {isUnavailable && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-text-soft">
          <ImageIcon aria-hidden="true" className="size-10" strokeWidth={1.25} />
          <p className="text-sm leading-none">{t("loadFailed")}</p>
        </div>
      )}

      {!isUnavailable && src && (
        <Image
          src={src}
          alt={source.alt}
          fill
          sizes="(min-width: 965px) 789px, calc(100vw - 4rem)"
          unoptimized={shouldSkipImageOptimization(src)}
          className="object-contain"
          onError={() => setIsFailed(true)}
        />
      )}
    </div>
  );
}
