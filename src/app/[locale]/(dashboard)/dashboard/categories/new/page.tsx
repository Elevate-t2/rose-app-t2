import { getTranslations } from "next-intl/server";
import { FormPageLayout } from "@/shared/ui/form-page-layout";
import { CategoryForm } from "@/feature/categories/component/category-form";
export default async function NewCategoryPage() {
  const t = await getTranslations("DashboardCategories");

  return (
    <FormPageLayout
      title={t("addTitle")}
      breadcrumbItems={[
        { label: t("breadcrumbDashboard"), href: "/dashboard" },
        { label: t("breadcrumbCategories"), href: "/dashboard/categories" },
        { label: t("breadcrumbAdd") },
      ]}
    >
      <CategoryForm />
    </FormPageLayout>
  );
}