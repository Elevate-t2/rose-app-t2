"use client";

import { useState, type Ref } from "react";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { useObjectUrl } from "@/shared/hooks/product-images/use-object-url";
import type { ImageItem } from "@/shared/lib/types/dashboard/product-images";
import { getImageName, shouldSkipImageOptimization } from "@/shared/lib/utils/product-images.util";

interface ImageThumbnailProps {
  item: ImageItem;
  isDisabled: boolean;
  onOpen: () => void;
  onRemove: () => void;
  removeButtonRef: Ref<HTMLButtonElement>;
}

// 64 x 64 tile [PROPOSAL: not drawn in Figma]. Click opens the dialog at this image; X removes it.
export function ImageThumbnail({
  item,
  isDisabled,
  onOpen,
  onRemove,
  removeButtonRef,
}: ImageThumbnailProps) {
  // Translation
  const t = useTranslations("dashboard.productImages");

  // State
  const [isFailed, setIsFailed] = useState(false);

  // Hooks
  const fileUrl = useObjectUrl(item.kind === "new" ? item.file : null);

  // Variables
  const src = item.kind === "new" ? fileUrl : item.url;
  const name = getImageName(item);

  return (
    <div className="relative size-16">
      {/* Preview */}
      <button
        type="button"
        aria-label={t("open", { name })}
        onClick={onOpen}
        className="relative block size-16 overflow-hidden rounded-md border border-border-subtle bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-primary"
      >
        {isFailed && (
          <span aria-hidden="true" className="grid size-full place-items-center text-text-soft">
            <ImageIcon className="size-6" strokeWidth={1.25} />
          </span>
        )}

        {!isFailed && src && (
          <Image
            src={src}
            alt=""
            fill
            sizes="64px"
            unoptimized={shouldSkipImageOptimization(src)}
            className="object-cover"
            onError={() => setIsFailed(true)}
          />
        )}
      </button>

      {/* Remove */}
      <button
        ref={removeButtonRef}
        type="button"
        aria-label={t("remove", { name })}
        disabled={isDisabled}
        onClick={onRemove}
        className="group/remove absolute end-0 top-0 grid size-6 place-items-center rounded-full focus-visible:outline-none disabled:hidden"
      >
        <span className="grid size-5 place-items-center rounded-full bg-background text-foreground shadow-sm transition-colors group-hover/remove:bg-bg-danger group-hover/remove:text-background group-focus-visible/remove:outline-2 group-focus-visible/remove:outline-border-primary">
          <X aria-hidden="true" className="size-3" strokeWidth={2} />
        </span>
      </button>
    </div>
  );
}
