// src/app/[locale]/dashboard/categories/[id]/edit/page.tsx
"use client";

import { useParams } from "next/navigation";
import { useCategory } from "../../use-category";
import { PageBreadcrumb } from "../../page-breadcrumb";
import { CategoryForm } from "../../category-form";

export default function UpdateCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const { data: category, isLoading } = useCategory(id);

  const label = category?.title
    ? `Update Category: ${category.title}`
    : "Update Category";

  return (
    <>
      <PageBreadcrumb
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Categories", href: "/dashboard/categories" },
          { label },
        ]}
      />

      <div className="space-y-4 p-4 sm:p-6">
        <h1 className="text-lg font-semibold sm:text-xl">{label}</h1>

        {isLoading ? (
          <div className="h-72 animate-pulse rounded-xl bg-muted" />
        ) : !category ? (
          <p className="text-sm text-muted-foreground">Category not found.</p>
        ) : (
          <CategoryForm key={category.id} category={category} />
        )}
      </div>
    </>
  );
}