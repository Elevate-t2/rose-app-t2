import { useTranslations } from "next-intl";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import { Input } from "@/shared/ui/input";
import type { ProductFormValues } from "./product-form.schema";

type ProductImagesProps = {
  register: UseFormRegister<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
};

export default function ProductImages({ errors, register }: ProductImagesProps) {
  const t = useTranslations("dashboardProductForm");
  const error = (message?: string) => (message ? t(message) : undefined);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Input
        id="cover"
        type="file"
        accept="image/*"
        label={t("cover")}
        error={error(errors.cover?.message)}
        {...register("cover")}
      />

      <Input
        id="gallery"
        type="file"
        accept="image/*"
        multiple
        label={t("gallery")}
        error={error(errors.gallery?.message)}
        {...register("gallery")}
      />
    </div>
  );
}
