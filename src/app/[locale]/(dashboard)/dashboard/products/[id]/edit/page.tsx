import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { getProductById } from "../../__services/get-product";
import { ProductForm } from "../../_form/product-form";
import type { ProductFormInitial } from "../../_form/product-form.schema";

// `gallery` arrives as a JSON string, for example '["https://.../a.webp"]'.
function parseGallery(gallery: string): string[] {
  try {
    const parsed: unknown = JSON.parse(gallery);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export default async function UpdateProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getProductById(id);

  if (!result.ok) {
    // An id that does not exist (or is not a valid id) shows the Not Found page.
    if (result.code === "notFound" || result.code === "badRequest") notFound();
    throw new Error(`Failed to load the product (${result.code})`);
  }

  const { product } = result.data;
  const t = await getTranslations("dashboardProductForm");

  const initial: ProductFormInitial = {
    values: {
      title: product.title,
      description: product.description,
      price: String(product.price),
      // The form edits a percentage, so a fixed-amount discount starts empty.
      discount: product.discountType === "PERCENT" ? String(product.discountValue ?? "") : "",
      stock: String(product.stock),
      categoryId: product.categoryId,
      occasionId: product.occasions[0]?.occasion.id ?? "",
    },
    coverUrl: product.cover,
    galleryUrls: parseGallery(product.gallery),
  };

  const title = t("updateTitle", { title: product.title });

  return (
    <div className="space-y-6">
      {/* truncate: a very long name ends with "..." and does not break the layout */}
      <h1 title={title} className="truncate text-2xl font-bold text-text-primary">
        {title}
      </h1>

      <div className="rounded-2xl bg-bg-plain p-6">
        <div className="max-w-3xl">
          <ProductForm mode="update" productId={product.id} initial={initial} />
        </div>
      </div>
    </div>
  );
}
