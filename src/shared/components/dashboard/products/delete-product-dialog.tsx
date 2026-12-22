"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";

import type { DashboardProduct } from "@/shared/lib/types/dashboard/products";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/shared/ui/dialog";

const ACTION_CLASS = "h-11 flex-1 rounded-[10px] px-4 py-3.5 text-base font-medium";

interface DeleteProductDialogProps {
  product: DashboardProduct | null;
  isDeleting: boolean;
  onConfirm: () => void;
  onOpenChange: (isOpen: boolean) => void;
}

export function DeleteProductDialog({
  product,
  isDeleting,
  onConfirm,
  onOpenChange,
}: DeleteProductDialogProps) {
  // Translation
  const t = useTranslations("dashboard.products.deleteDialog");

  return (
    <Dialog open={product !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100%-2rem)] gap-0 rounded-2xl border-0 bg-bg-plain p-6 pt-18 sm:max-w-118.5 sm:rounded-2xl">
        <div className="flex flex-col items-center gap-6 text-center">
          <div aria-hidden="true" className="flex size-27.5 items-center justify-center">
            <div className="flex size-26.25 items-center justify-center rounded-full bg-bg-inverse/5">
              <div className="flex size-17.5 items-center justify-center rounded-full bg-bg-inverse/15">
                <Trash2 className="size-7.25 text-text-plain" />
              </div>
            </div>
          </div>

          <DialogTitle className="text-lg leading-4.75 font-semibold text-text-plain">
            {t("title")}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {t("description", { name: product?.title ?? "" })}
          </DialogDescription>
        </div>

        <div className="flex gap-2.5 pt-14">
          <Button
            type="button"
            variant="subtle"
            disabled={isDeleting}
            onClick={() => onOpenChange(false)}
            className={ACTION_CLASS}
          >
            {t("cancel")}
          </Button>
          <Button
            type="button"
            variant="destructive"
            loading={isDeleting}
            onClick={onConfirm}
            className={ACTION_CLASS}
          >
            {t("confirm")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
