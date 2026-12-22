"use client";

import { CircleAlert, PackageOpen, SearchX } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";

import { useDeleteProduct } from "@/shared/lib/apis/dashboard/mutations/use-delete-product";
import { useDashboardProducts } from "@/shared/lib/apis/dashboard/queries/use-dashboard-products";
import type { DashboardProduct } from "@/shared/lib/types/dashboard/products";
import { Button } from "@/shared/ui/button";
import { DeleteProductDialog } from "./delete-product-dialog";
import {
  ProductRow,
  ProductsMessageRow,
  ProductsSkeletonRows,
  ProductsTable,
} from "./products-table";
import { ProductsSearch } from "./products-search";

export function ProductsList() {
  // Translation
  const t = useTranslations("dashboard.products");

  // State
  const [productToDelete, setProductToDelete] = useState<DashboardProduct | null>(null);

  // Query
  const { data, isPending, isError, isPlaceholderData, refetch, params } = useDashboardProducts();

  // Mutation
  const { mutate: deleteProduct, isPending: isDeleting } = useDeleteProduct();

  // Variables
  const products = data?.products ?? [];
  // Deleting the last row of a page leaves that page empty. The pagination moves back a page, so keep the skeleton until then.
  const isPageOutOfRange = products.length === 0 && (data?.total ?? 0) > 0;

  // Functions
  const handleDialogOpenChange = (isOpen: boolean) => {
    if (!isOpen && !isDeleting) setProductToDelete(null);
  };

  const handleConfirmDelete = () => {
    if (!productToDelete) return;

    deleteProduct(productToDelete.id, {
      onSuccess: () => {
        toast.success(t("toast.deleted"));
        setProductToDelete(null);
      },
      onError: () => toast.error(t("toast.deleteFailed")),
    });
  };

  const renderRows = () => {
    if (isPending || isPageOutOfRange) return <ProductsSkeletonRows />;

    if (isError && !data) {
      return (
        <ProductsMessageRow
          isError
          icon={CircleAlert}
          title={t("error.title")}
          action={
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={() => refetch()}
            >
              {t("error.retry")}
            </Button>
          }
        />
      );
    }

    if (products.length === 0 && params.search) {
      return (
        <ProductsMessageRow
          icon={SearchX}
          title={t("noResults.title")}
          description={t("noResults.description", { search: params.search })}
        />
      );
    }

    if (products.length === 0) {
      return (
        <ProductsMessageRow
          icon={PackageOpen}
          title={t("empty.title")}
          description={t("empty.description")}
        />
      );
    }

    return products.map((product) => (
      <ProductRow key={product.id} product={product} onDelete={setProductToDelete} />
    ));
  };

  return (
    <>
      <ProductsSearch />
      <ProductsTable isBusy={isPlaceholderData}>{renderRows()}</ProductsTable>
      <DeleteProductDialog
        product={productToDelete}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        onOpenChange={handleDialogOpenChange}
      />
    </>
  );
}
