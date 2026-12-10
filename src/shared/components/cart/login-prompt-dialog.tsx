"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Button, buttonVariants } from "@/shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";

interface LoginPromptDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

// Shown when a guest tries to add to cart: the cart needs an account
export function LoginPromptDialog({ isOpen, onOpenChange }: LoginPromptDialogProps) {
  const t = useTranslations("cart");

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{t("loginTitle")}</DialogTitle>
          <DialogDescription>{t("loginDescription")}</DialogDescription>
        </DialogHeader>

        <DialogFooter className="gap-2">
          <DialogClose asChild>
            <Button type="button" variant="ghost">
              {t("loginCancel")}
            </Button>
          </DialogClose>

          {/* Styled Link, not <Button asChild>: Button adds a second child that Slot rejects */}
          <Link href="/login" className={buttonVariants()}>
            {t("loginAction")}
          </Link>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
