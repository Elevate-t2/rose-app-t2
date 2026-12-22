import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Link } from "@/i18n/navigation";
import { ProductsList } from "@/shared/components/dashboard/products/products-list";
import { ProductsPagination } from "@/shared/components/dashboard/products/products-pagination";
import { ProductsListSkeleton } from "@/shared/components/dashboard/products/products-table";
import { ADD_PRODUCT_PATH } from "@/shared/lib/constants/dashboard-products.constant";
import { Button } from "@/shared/ui/button";

export default async function DashboardProductsPage() {
  const t = await getTranslations("dashboard.products");

  return (
    <section aria-labelledby="dashboard-products-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-2xl bg-bg-plain p-4 md:gap-5 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <h1
            id="dashboard-products-title"
            className="text-xl font-semibold text-text-plain md:text-2xl"
          >
            {t("title")}
          </h1>

          <Button
            asChild
            variant="primary"
            className="size-10 rounded-[10px] bg-bg-primary-strong p-0 hover:bg-bg-primary md:h-11 md:w-auto md:gap-2.5 md:p-2.5"
          >
            <Link href={ADD_PRODUCT_PATH}>
              <Plus aria-hidden="true" className="size-5" />
              <span className="sr-only md:not-sr-only">{t("addProduct")}</span>
            </Link>
          </Button>
        </div>

        {/* The list reads the page and the search from the URL, so it renders inside Suspense. */}
        <Suspense fallback={<ProductsListSkeleton />}>
          <ProductsList />
        </Suspense>
      </div>

      <Suspense>
        <ProductsPagination />
      </Suspense>
    </section>
  );
}
