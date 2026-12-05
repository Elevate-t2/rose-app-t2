"use client";

import { BrushCleaning } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/shared/ui/dialog";

interface ClearWishlistDialogProps {
  open: boolean;
  isClearing: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function ClearWishlistDialog({
  open,
  isClearing,
  onOpenChange,
  onConfirm,
}: ClearWishlistDialogProps) {
  const t = useTranslations("wishlist");

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => !isClearing && onOpenChange(nextOpen)}
    >
      <DialogContent
        className="max-w-[474px] rounded-2xl border-none bg-bg-plain p-6 shadow-xl sm:p-8"
        aria-describedby={undefined}
      >
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex size-24 items-center justify-center rounded-full bg-bg-muted/60">
            <div className="flex size-16 items-center justify-center rounded-full bg-bg-muted">
              <BrushCleaning
                className="size-8 text-text-soft"
                strokeWidth={1.75}
              />
            </div>
          </div>

          <DialogTitle className="max-w-[300px] text-base font-bold leading-snug text-text-plain sm:text-lg">
            {t("clearConfirm")}
          </DialogTitle>

          <div className="mt-8 flex w-full items-center gap-3">
            <Button
              variant="subtle"
              disabled={isClearing}
              className="h-11 flex-1 cursor-pointer rounded-lg border border-border-soft bg-bg-muted text-sm font-semibold text-text-plain shadow-none hover:bg-bg-soft"
              onClick={() => onOpenChange(false)}
            >
              {t("cancel")}
            </Button>
            <Button
              variant="destructive"
              loading={isClearing}
              className="h-11 flex-1 cursor-pointer rounded-lg bg-bg-danger text-sm font-semibold text-text-inverse shadow-none hover:bg-bg-danger-saturated"
              onClick={onConfirm}
            >
              {t("confirm")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
