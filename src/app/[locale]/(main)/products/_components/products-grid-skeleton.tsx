import { PRODUCTS_GRID_CLASS, PRODUCTS_PAGE_SIZE } from "@/shared/lib/constants/products.constant";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

// Placeholders never reorder, so their position is a stable key
const SKELETON_SLOTS = Array.from({ length: PRODUCTS_PAGE_SIZE }, (_, index) => index);

export function ProductsGridSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn(PRODUCTS_GRID_CLASS, className)} aria-hidden="true">
      {SKELETON_SLOTS.map((slot) => (
        <div key={slot} className="flex flex-col gap-4">
          <div className="h-52 animate-pulse sm:h-68 rounded-lg bg-bg-muted" />
          <div className="h-4 w-3/4 animate-pulse rounded bg-bg-muted" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-bg-muted" />
        </div>
      ))}
    </div>
  );
}
