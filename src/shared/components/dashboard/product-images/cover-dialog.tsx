"use client";

import { useTranslations } from "next-intl";

import type { CoverDialogProps, ViewerSource } from "@/shared/lib/types/dashboard/product-images";

import { ImageViewerDialog } from "./image-viewer-dialog";
import { ViewerImageArea } from "./viewer-image-area";

// Accepts the public ViewerImage; the upload field also passes a chosen file.
type CoverDialogInternalProps = Omit<CoverDialogProps, "image"> & { image: ViewerSource | null };

// Same shell as the gallery with one image and no navigation (Figma has no separate cover dialog).
export function CoverDialog({ open, image, onClose }: CoverDialogInternalProps) {
  // Translation
  const t = useTranslations("dashboard.productImages");

  return (
    <ImageViewerDialog open={open} title={t("coverTitle")} onClose={onClose}>
      <ViewerImageArea key={image?.id ?? "empty"} source={image} />
    </ImageViewerDialog>
  );
}
