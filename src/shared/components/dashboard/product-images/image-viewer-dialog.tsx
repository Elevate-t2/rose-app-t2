"use client";

import { useRef, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";

import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle } from "@/shared/ui/dialog";

interface ImageViewerDialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

// Shared shell for the cover and gallery dialogs (Figma: Gallery Dialog, 933 x 690).
// Built from the dialog parts because the shared DialogContent adds its own right-aligned, English-only close button.
export function ImageViewerDialog({ open, title, onClose, children }: ImageViewerDialogProps) {
  // Translation
  const t = useTranslations("dashboard.productImages");

  // Ref
  const openerRef = useRef<HTMLElement | null>(null);

  // Functions
  // Radix only returns focus to a DialogTrigger. These dialogs are controlled and have none,
  // so remember what was focused before opening and restore it on close.
  const handleOpenAutoFocus = (): void => {
    const { activeElement } = document;
    openerRef.current = activeElement instanceof HTMLElement ? activeElement : null;
  };

  const handleCloseAutoFocus = (event: Event): void => {
    const opener = openerRef.current;
    openerRef.current = null;
    if (!opener?.isConnected) return;

    event.preventDefault();
    opener.focus();
  };

  const handleOpenChange = (isOpen: boolean): void => {
    if (!isOpen) onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogPortal>
        <DialogOverlay />

        <DialogPrimitive.Content
          aria-describedby={undefined}
          onOpenAutoFocus={handleOpenAutoFocus}
          onCloseAutoFocus={handleCloseAutoFocus}
          className="fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-233.25 flex-col gap-2.5 overflow-y-auto rounded-2xl bg-viewer-bg p-4 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 md:px-6 md:pt-6 md:pb-14"
        >
          {/* Accessible title */}
          <DialogTitle className="sr-only">{title}</DialogTitle>

          {/* Header */}
          <div className="sticky top-0 z-10 flex justify-end bg-viewer-bg px-2.5 pb-3 md:pb-9">
            <DialogClose className="grid size-6.25 place-items-center rounded-sm text-viewer-close/50 transition-colors hover:text-viewer-close focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-field-border-focus">
              <X aria-hidden="true" className="size-6.25" strokeWidth={1.5} />
              <span className="sr-only">{t("close")}</span>
            </DialogClose>
          </div>

          {/* Body */}
          <div className="mx-auto flex w-full max-w-197.25 flex-col gap-6">{children}</div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
