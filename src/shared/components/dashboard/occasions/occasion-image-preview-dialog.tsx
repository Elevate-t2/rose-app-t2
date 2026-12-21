"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";

interface OccasionImagePreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  imageUrl: string | null;
  title: string;
}

export function OccasionImagePreviewDialog({
  open,
  onOpenChange,
  imageUrl,
  title,
}: OccasionImagePreviewDialogProps) {
  const t = useTranslations("dashboard.occasions");

  if (!imageUrl) {
    return null;
  }

  const isExternalHttpUrl =
    imageUrl.startsWith("https://") || imageUrl.startsWith("http://");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-2xl border border-border bg-bg-plain p-6 shadow-xl">
        <DialogHeader>
          <DialogTitle className="truncate text-text-plain">
            {t("form.imagePreviewTitle", { title: title || t("table.title") })}
          </DialogTitle>
        </DialogHeader>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-bg-muted">
          <Image
            src={imageUrl}
            alt={t("form.imagePreviewAlt", { title: title || t("table.title") })}
            fill
            unoptimized
            sizes="(max-width: 640px) 90vw, 512px"
            className="object-contain"
          />
        </div>

        <DialogFooter className="gap-2 sm:justify-between sm:space-x-0">
          {isExternalHttpUrl ? (
            <Button asChild variant="outline">
              <a href={imageUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden="true" />
                <span>{t("actions.openInNewTab")}</span>
              </a>
            </Button>
          ) : (
            <span />
          )}

          <DialogClose asChild>
            <Button type="button" variant="subtle">
              {t("actions.close")}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
