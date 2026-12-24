"use client";

import { useTranslations } from "next-intl";

import type { GalleryDialogProps, ViewerSource } from "@/shared/lib/types/dashboard/product-images";

import { GalleryViewer } from "./gallery-viewer";
import { ImageViewerDialog } from "./image-viewer-dialog";

// Accepts the public ViewerImage list; the upload field also passes chosen files.
type GalleryDialogInternalProps = Omit<GalleryDialogProps, "images"> & { images: ViewerSource[] };

export function GalleryDialog({
  open,
  images,
  initialIndex = 0,
  onClose,
}: GalleryDialogInternalProps) {
  // Translation
  const t = useTranslations("dashboard.productImages");

  return (
    <ImageViewerDialog open={open} title={t("galleryTitle")} onClose={onClose}>
      <GalleryViewer sources={images} initialIndex={initialIndex} />
    </ImageViewerDialog>
  );
}
