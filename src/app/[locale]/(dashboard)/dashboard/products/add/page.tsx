import { useTranslations } from "next-intl";

import { ProductForm } from "../_form/product-form";

export default function AddProductPage() {
  const t = useTranslations("dashboardProductForm");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-text-primary">{t("addTitle")}</h1>

      <div className="rounded-2xl bg-bg-plain p-6">
        <div className="max-w-3xl">
          <ProductForm mode="add" />
        </div>
      </div>
    </div>
  );
}
