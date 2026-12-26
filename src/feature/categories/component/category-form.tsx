"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { useRouter } from "@/i18n/navigation";
import { FormField, getFieldAriaProps } from "@/shared/ui/form-field";
import { ImageUploadField } from "@/shared/ui/image-upload-field";
import { ResourceFormCard } from "@/shared/ui/resource-form-card";
import { buildCategoryFormData } from "../category-form-data";
import { useCreateCategory, useUpdateCategory } from "../hooks/use-category-mutations";
import { useCategorySchema } from "../hooks/use-category-schema";
import type { Category, CategoryFormValues } from "../types";

export function CategoryForm({ category }: { category?: Category }) {
  // Translation
  const t = useTranslations("DashboardCategories");

  // Navigation
  const router = useRouter();

  // Mutation
  const goBackToList = () => router.push("/dashboard/categories");
  const createMutation = useCreateCategory(goBackToList);
  const updateMutation = useUpdateCategory(goBackToList);

  // Custom hooks
  const schema = useCategorySchema({ isEdit: Boolean(category) });

  // Form
  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { title: category?.title ?? "" },
  });

  // Variables
  const isPending = createMutation.isPending || updateMutation.isPending;
  const titleError = form.formState.errors.title?.message;
  const submitLabel = category ? t("submitUpdate") : t("submitAdd");
  console.log({
    isValid: form.formState.isValid,
    errors: form.formState.errors,
    values: form.getValues(),
  });
  // Functions
  const handleSubmit = form.handleSubmit((values) => {
  const formData = buildCategoryFormData(values);

  if (category) {
    formData.append("id", category.id);
    updateMutation.mutate(formData);
    return;
  }
  createMutation.mutate(formData);
});
  return (
    <ResourceFormCard
      onSubmit={handleSubmit}
      submitLabel={isPending ? t("saving") : submitLabel}
      isSubmitDisabled={!form.formState.isValid || isPending}
    >
      <FormField id="title" label={t("nameLabel")} isRequired errorMessage={titleError}>
        <Input
          id="title"
          placeholder={t("namePlaceholder")}
          {...form.register("title")}
          {...getFieldAriaProps("title", titleError)}
        />
      </FormField>

      <Controller
        control={form.control}
        name="image"
        render={({ field, fieldState }) => (
          <ImageUploadField
            id="image"
            label={t("imageLabel")}
            uploadLabel={t("uploadFile")}
            viewLabel={t("viewImage")}
            currentImageUrl={category?.image}
            isRequired={!category}
            errorMessage={fieldState.error?.message}
            onChange={field.onChange}
          />
        )}
      />
    </ResourceFormCard>
  );
}
