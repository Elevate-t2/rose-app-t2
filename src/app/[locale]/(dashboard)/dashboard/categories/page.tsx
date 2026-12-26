import { CategoriesList } from "@/feature/categories/component/categories-list";
import { Suspense } from "react";

export default function CategoriesPage() {
  return (
    <Suspense>
      <CategoriesList />
    </Suspense>
  );
}