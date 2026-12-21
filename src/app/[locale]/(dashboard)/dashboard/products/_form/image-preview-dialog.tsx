"use client";

import { ImageIcon, Images } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";

type ImagePreviewDialogProps = {
  label: string;
  title: string;
  urls: string[];
  icon?: React.ReactNode;
};

// Simple placeholder until the shared image dialogs from the Product Images ticket are merged.
export function ImagePreviewDialog({ label, title, urls, icon }: ImagePreviewDialogProps) {
  if (urls.length === 0) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="flex w-fit items-center gap-2 rounded-lg border border-border-soft px-3 py-2 text-sm font-medium text-text-info"
        >
          {icon}
          {label}
        </button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="sr-only">{title}</DialogDescription>
        </DialogHeader>

        <div className="grid max-h-[70vh] grid-cols-2 gap-3 overflow-y-auto">
          {urls.map((url) => (
            <a key={url} href={url} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className="aspect-square w-full rounded-lg object-cover" />
            </a>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

type ImagePreviewButtonsProps = {
  coverUrl: string | null;
  galleryUrls: string[];
};

// Update page (Figma): "View product cover" and "View product gallery" under the selects.
export function ImagePreviewButtons({ coverUrl, galleryUrls }: ImagePreviewButtonsProps) {
  const t = useTranslations("dashboardProductForm");

  return (
    <div className="flex flex-wrap justify-end gap-3">
      <ImagePreviewDialog
        label={t("viewCover")}
        title={t("coverPreviewTitle")}
        urls={coverUrl ? [coverUrl] : []}
        icon={<ImageIcon className="size-4" aria-hidden />}
      />
      <ImagePreviewDialog
        label={t("viewGallery")}
        title={t("galleryPreviewTitle")}
        urls={galleryUrls}
        icon={<Images className="size-4" aria-hidden />}
      />
    </div>
  );
}
