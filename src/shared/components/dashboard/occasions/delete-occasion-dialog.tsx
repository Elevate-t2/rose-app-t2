"use client";

import { AlertCircle, Trash2, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import type { Occasion } from "@/types/product";

interface DeleteOccasionDialogProps {
  occasion: Occasion | null;
  isDeleting: boolean;
  errorMessage: string | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function DeleteOccasionDialog({
  occasion,
  isDeleting,
  errorMessage,
  onOpenChange,
  onConfirm,
}: DeleteOccasionDialogProps) {
  const t = useTranslations("dashboard.occasions");

  function handleOpenChange(nextOpen: boolean): void {
    if (isDeleting) return;
    onOpenChange(nextOpen);
  }

  return (
    <Dialog open={Boolean(occasion)} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md rounded-2xl border border-border bg-bg-plain p-6 shadow-xl sm:p-8 [&>button:last-child]:hidden">
        <DialogClose
          disabled={isDeleting}
          className="absolute end-4 top-4 rounded-sm text-text-muted opacity-70 outline-hidden transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">{t("actions.close")}</span>
        </DialogClose>

        <DialogHeader className="items-center gap-4 space-y-0 text-center sm:text-center">
          <div className="flex size-24 items-center justify-center rounded-full bg-bg-muted">
            <div className="flex size-16 items-center justify-center rounded-full bg-bg-danger-fade">
              <Trash2 className="size-7 text-text-danger" aria-hidden="true" />
            </div>
          </div>

          <DialogTitle className="text-xl text-text-plain">
            {t("deleteDialog.title")}
          </DialogTitle>

          <DialogDescription className="text-sm text-text-soft">
            {t("deleteDialog.description", { title: occasion?.title ?? "" })}
          </DialogDescription>
        </DialogHeader>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-border-danger-faint bg-bg-danger-fade px-3.5 py-2.5 text-start text-sm text-text-danger"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        <DialogFooter className="mt-2 gap-3 sm:grid sm:grid-cols-2 sm:space-x-0">
          <DialogClose asChild>
            <Button
              type="button"
              variant="subtle"
              className="w-full"
              disabled={isDeleting}
            >
              {t("deleteDialog.cancel")}
            </Button>
          </DialogClose>

          <Button
            type="button"
            variant="destructive"
            className="w-full"
            loading={isDeleting}
            disabled={isDeleting}
            onClick={onConfirm}
          >
            {isDeleting ? t("deleteDialog.deleting") : t("deleteDialog.confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
