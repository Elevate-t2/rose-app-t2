import type { LucideIcon } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import type { ReactNode } from "react";

import {
  LOW_STOCK_MAX,
  MAX_RATING,
  PRODUCTS_SKELETON_ROWS,
} from "@/shared/lib/constants/dashboard-products.constant";
import type { DashboardProduct } from "@/shared/lib/types/dashboard/products";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { ProductRowActions } from "./product-row-actions";

// Figma rows: 20px at both edges and 20px between cells (16px on mobile).
const CELL_CLASS = "px-2 first:ps-4 last:pe-4 md:px-2.5 md:first:ps-5 md:last:pe-5";
const DESKTOP_ONLY_CLASS = "hidden md:table-cell";
const ROW_CLASS = "h-15 border-b border-border-muted last:border-b-0";

const COLUMNS = [
  { key: "name", className: "" },
  { key: "price", className: "" },
  { key: "stock", className: "" },
  { key: "sales", className: DESKTOP_ONLY_CLASS },
  { key: "ratings", className: DESKTOP_ONLY_CLASS },
] as const;

const COLUMNS_COUNT = COLUMNS.length + 1;

interface ProductsTableProps {
  children: ReactNode;
  isBusy?: boolean;
}

export function ProductsTable({ children, isBusy = false }: ProductsTableProps) {
  // Translation
  const t = useTranslations("dashboard.products");

  return (
    <div className="overflow-hidden rounded-[10px] border border-border-muted bg-bg-plain">
      <table
        aria-label={t("tableLabel")}
        aria-busy={isBusy || undefined}
        className="w-full table-fixed border-collapse"
      >
        <thead className="bg-bg-subtle">
          <tr className="h-10 border-b border-border-muted text-[13px] text-text-plain">
            {COLUMNS.map(({ key, className }) => (
              <th
                key={key}
                scope="col"
                className={cn(CELL_CLASS, "text-start font-medium", className)}
              >
                {t(`columns.${key}`)}
              </th>
            ))}
            <th scope="col" className={cn(CELL_CLASS, "w-12 md:w-40")}>
              <span className="sr-only">{t("columns.actions")}</span>
            </th>
          </tr>
        </thead>
        <tbody className={cn("transition-opacity", isBusy && "opacity-60")}>{children}</tbody>
      </table>
    </div>
  );
}

interface ProductRowProps {
  product: DashboardProduct;
  onDelete: (product: DashboardProduct) => void;
}

export function ProductRow({ product, onDelete }: ProductRowProps) {
  // Translation
  const t = useTranslations("dashboard.products");
  const format = useFormatter();

  // Variables
  const isLowStock = product.stock <= LOW_STOCK_MAX;

  return (
    <tr
      className={cn(
        ROW_CLASS,
        "text-sm text-text-plain transition-colors hover:bg-bg-primary-fade"
      )}
    >
      <td className={CELL_CLASS}>
        <span title={product.title} className="line-clamp-2 font-semibold break-words">
          {product.title}
        </span>
      </td>
      <td className={CELL_CLASS}>
        {t("price", { price: format.number(product.price, { maximumFractionDigits: 2 }) })}
      </td>
      <td className={cn(CELL_CLASS, isLowStock && "font-semibold text-text-danger")}>
        {format.number(product.stock)}
      </td>
      <td className={cn(CELL_CLASS, DESKTOP_ONLY_CLASS)}>{format.number(product.sales)}</td>
      <td className={cn(CELL_CLASS, DESKTOP_ONLY_CLASS)}>
        <span className="font-semibold">
          {t("rating", {
            rating: format.number(product.rating, { maximumFractionDigits: 1 }),
            max: MAX_RATING,
          })}
        </span>{" "}
        <span className="text-xs">
          {t("ratingsCount", { count: format.number(product.ratingsCount) })}
        </span>
      </td>
      <td className={CELL_CLASS}>
        <ProductRowActions product={product} onDelete={onDelete} />
      </td>
    </tr>
  );
}

export function ProductsSkeletonRows() {
  // Translation
  const t = useTranslations("dashboard.products");

  return (
    <>
      <tr className="sr-only">
        <td role="status" colSpan={COLUMNS_COUNT}>
          {t("loading")}
        </td>
      </tr>
      {Array.from({ length: PRODUCTS_SKELETON_ROWS }, (_, rowIndex) => (
        <tr key={rowIndex} aria-hidden="true" className={ROW_CLASS}>
          {COLUMNS.map(({ key, className }) => (
            <td key={key} className={cn(CELL_CLASS, className)}>
              <span className="block h-3.5 w-3/4 animate-pulse rounded-md bg-bg-soft" />
            </td>
          ))}
          <td className={CELL_CLASS}>
            <span className="block h-6.75 w-8 animate-pulse rounded-md bg-bg-soft md:w-32" />
          </td>
        </tr>
      ))}
    </>
  );
}

interface ProductsMessageRowProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  isError?: boolean;
}

export function ProductsMessageRow({
  icon: Icon,
  title,
  description,
  action,
  isError = false,
}: ProductsMessageRowProps) {
  return (
    <tr>
      <td colSpan={COLUMNS_COUNT} className="px-4 py-12">
        <div
          role={isError ? "alert" : "status"}
          className="flex flex-col items-center gap-2 text-center"
        >
          <Icon
            aria-hidden="true"
            className={cn("mb-1 size-10", isError ? "text-text-danger" : "text-text-muted")}
          />
          <p className="text-base font-semibold text-text-plain">{title}</p>
          {description && <p className="text-sm text-text-soft">{description}</p>}
          {action}
        </div>
      </td>
    </tr>
  );
}

export function ProductsListSkeleton() {
  return (
    <>
      <div aria-hidden="true" className="h-12.5 rounded-[10px] border border-border-soft" />
      <ProductsTable>
        <ProductsSkeletonRows />
      </ProductsTable>
    </>
  );
}
