import { CategoryForm } from "../category-form";
import { PageBreadcrumb } from "../page-breadcrumb";

export default function NewCategoryPage() {
  return (
    <>
      <PageBreadcrumb
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Categories", href: "/dashboard/categories" },
          { label: "Add Category" },
        ]}
      />

      <div className="space-y-4 p-4 sm:p-6">
        <h1 className="text-lg font-semibold sm:text-xl">Add a New Category</h1>
        <CategoryForm />
      </div>
    </>
  );
}