
import { Suspense } from "react";

import { ProductGrid } from "@/shared/components/home/product-grid";
import { fetchCatalogProducts } from "@/shared/lib/utils/api";
import type { Product } from "@/types/product";

import { ProductsFilters } from "./products-filters";

type SearchParams = Record<string, string | string[] | undefined>;

function firstParam(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  let products: Product[] = [];
  try {
    products = await fetchCatalogProducts({
      categoryId: firstParam(params.categoryId),
      occasionId: firstParam(params.occasionId),
      rating: firstParam(params.rating),
      minPrice: firstParam(params.minPrice),
      maxPrice: firstParam(params.maxPrice),
    });
  } catch {
    products = [];
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="w-full shrink-0 lg:w-72">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}>
            <ProductsFilters />
          </Suspense>
        </div>

        <div className="min-w-0 flex-1">
          <ProductGrid products={products} />
        </div>
      </div>
    </main>
  );
}
