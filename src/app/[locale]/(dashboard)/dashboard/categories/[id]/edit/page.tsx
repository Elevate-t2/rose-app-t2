import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { FormPageLayout } from "@/shared/ui/form-page-layout";
import { getCategory } from "@/feature/categories/actions";
import { CategoryForm } from "@/feature/categories/component/category-form";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [t, category] = await Promise.all([
    getTranslations("DashboardCategories"),
    getCategory(id),
  ]);
  if (!category) notFound();

  const title = t("updateTitle", { name: category.title });

  return (
    <FormPageLayout
      title={title}
      breadcrumbItems={[
        { label: t("breadcrumbDashboard"), href: "/dashboard" },
        { label: t("breadcrumbCategories"), href: "/dashboard/categories" },
        { label: title },
      ]}
    >
      <CategoryForm category={category} />
    </FormPageLayout>
  );
}