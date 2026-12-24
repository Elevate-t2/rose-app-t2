"use client";

import { useState } from "react";
import { Icon, ImageIcon, type IconNode } from "lucide-react";
import { useTranslations } from "next-intl";

import type { ViewerImage } from "@/shared/lib/types/dashboard/product-images";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

import { CoverDialog } from "./cover-dialog";
import { GalleryDialog } from "./gallery-dialog";

interface ViewImagesButtonsProps {
  cover: ViewerImage | null;
  gallery: ViewerImage[];
  className?: string;
}

// Figma uses the earlier Lucide "images" drawing; the installed version has a different one.
const GALLERY_ICON_NODE: IconNode = [
  ["path", { d: "M18 22H4a2 2 0 0 1-2-2V6", key: "back" }],
  ["path", { d: "m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18", key: "hill" }],
  ["circle", { cx: "12", cy: "8", r: "2", key: "sun" }],
  ["rect", { width: "16", height: "16", x: "6", y: "2", rx: "2", key: "front" }],
];

const BUTTON_CLASS_NAME =
  "flex h-9.5 w-full items-center justify-start gap-1.5 rounded-md border border-viewer-hairline p-2.5 text-sm leading-none whitespace-nowrap text-field-link transition-colors hover:bg-bg-info-fade focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-field-border-focus md:w-auto";

// Figma: Update Product. Row aligned to the inline end on desktop, stacked full width on mobile.
export function ViewImagesButtons({ cover, gallery, className }: ViewImagesButtonsProps) {
  // Translation
  const t = useTranslations("dashboard.productImages");

  // State
  const [openDialog, setOpenDialog] = useState<"cover" | "gallery" | null>(null);

  return (
    <div className={cn("flex flex-col gap-2.5 md:flex-row md:justify-end", className)}>
      <button type="button" onClick={() => setOpenDialog("cover")} className={BUTTON_CLASS_NAME}>
        <ImageIcon aria-hidden="true" className="size-4.5 shrink-0" strokeWidth={1.25} />
        {t("viewCover")}
      </button>

      <button type="button" onClick={() => setOpenDialog("gallery")} className={BUTTON_CLASS_NAME}>
        <Icon
          iconNode={GALLERY_ICON_NODE}
          aria-hidden="true"
          className="size-4.5 shrink-0"
          strokeWidth={1.25}
        />
        {t("viewGallery")}
      </button>

      <CoverDialog
        open={openDialog === "cover"}
        image={cover}
        onClose={() => setOpenDialog(null)}
      />
      <GalleryDialog
        open={openDialog === "gallery"}
        images={gallery}
        onClose={() => setOpenDialog(null)}
      />
    </div>
  );
}
