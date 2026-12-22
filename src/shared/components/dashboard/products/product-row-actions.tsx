"use client";

import { EllipsisVertical, Pencil, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { getEditProductPath } from "@/shared/lib/constants/dashboard-products.constant";
import type { DashboardProduct } from "@/shared/lib/types/dashboard/products";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

const BADGE_CLASS =
  "inline-flex h-6.75 items-center gap-1 rounded-md px-2 py-1 text-xs leading-4.75 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none";

interface ProductRowActionsProps {
  product: DashboardProduct;
  onDelete: (product: DashboardProduct) => void;
}

export function ProductRowActions({ product, onDelete }: ProductRowActionsProps) {
  // Translation
  const t = useTranslations("dashboard.products");

  // Variables
  const editPath = getEditProductPath(product.id);

  // Functions
  const handleDelete = () => onDelete(product);

  return (
    <>
      {/* Desktop: Edit and Delete badges */}
      <div className="hidden items-center gap-2 md:flex">
        <Link
          href={editPath}
          aria-label={t("editProduct", { name: product.title })}
          className={cn(
            BADGE_CLASS,
            "bg-bg-info/10 text-text-info hover:bg-bg-info/20 focus-visible:ring-border-info"
          )}
        >
          <Pencil aria-hidden="true" className="size-3.5" />
          {t("edit")}
        </Link>
        <button
          type="button"
          onClick={handleDelete}
          aria-label={t("deleteProduct", { name: product.title })}
          className={cn(
            BADGE_CLASS,
            "cursor-pointer bg-bg-danger/10 text-text-danger hover:bg-bg-danger/20 focus-visible:ring-border-danger"
          )}
        >
          <Trash2 aria-hidden="true" className="size-3.5" />
          {t("delete")}
        </button>
      </div>

      {/* Mobile: one menu button per row */}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label={t("rowActions", { name: product.title })}
            className="ms-auto flex size-8 cursor-pointer items-center justify-center rounded-md border border-border-muted text-text-soft transition-colors hover:bg-bg-muted focus-visible:ring-2 focus-visible:ring-border-primary/50 focus-visible:outline-none md:hidden"
          >
            <EllipsisVertical aria-hidden="true" className="size-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem asChild className="text-text-info focus:text-text-info">
            <Link href={editPath}>
              <Pencil aria-hidden="true" className="size-4" />
              {t("edit")}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={handleDelete}
            className="text-text-danger focus:text-text-danger"
          >
            <Trash2 aria-hidden="true" className="size-4" />
            {t("delete")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
