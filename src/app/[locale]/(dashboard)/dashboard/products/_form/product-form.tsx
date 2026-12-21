"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { useRouter } from "@/i18n/navigation";
import { useCategories } from "@/shared/hooks/product-filter/use-categories";
import { useOccasions } from "@/shared/hooks/product-filter/use-ossasion";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import {
  createProductAction,
  type ProductActionResult,
  updateProductAction,
} from "../_actions/product.actions";
import { OptionSelect } from "./option-select";
import { getPriceAfterDiscount } from "./price";
import {
  addProductSchema,
  type ProductFormInitial,
  type ProductFormTextValues,
  type ProductFormValues,
  updateProductSchema,
} from "./product-form.schema";
import { ImagePreviewButtons } from "./image-preview-dialog";
import ProductImages from "./product-images";

const PRODUCTS_PATH = "/dashboard/products";

const EMPTY_VALUES: ProductFormTextValues = {
  title: "",
  description: "",
  price: "",
  discount: "",
  stock: "",
  categoryId: "",
  occasionId: "",
};

// One form for both pages: "add" starts empty, "update" starts with the product's data.
type ProductFormProps =
  | { mode: "add" }
  | { mode: "update"; productId: string; initial: ProductFormInitial };

export function ProductForm(props: ProductFormProps) {
  const t = useTranslations("dashboardProductForm");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const isUpdate = props.mode === "update";
  const initial = props.mode === "update" ? props.initial : undefined;

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors, isValid, dirtyFields },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(isUpdate ? updateProductSchema : addProductSchema),
    mode: "onChange",
    defaultValues: initial?.values ?? EMPTY_VALUES,
  });

  const [price, discount] = watch(["price", "discount"]);
  const priceAfterDiscount = getPriceAfterDiscount(price, discount);

  const categories = useCategories();
  const occasions = useOccasions();

  // Each page of the API holds a list: flatMap joins them, map gives the select its { value, label }.
  const categoryOptions =
    categories.data?.pages
      .flatMap((page) => page.payload.data)
      .map((category) => ({ value: category.id, label: category.title })) ?? [];

  const occasionOptions =
    occasions.data?.pages
      .flatMap((page) => page.payload.data)
      .map((occasion) => ({ value: occasion.id, label: occasion.title })) ?? [];

  const error = (message?: string) => (message ? t(message) : undefined);

  const getErrorMessage = (result: Extract<ProductActionResult, { ok: false }>) => {
    if (result.message) return result.message; // the API's own message
    if (result.code === "uploadFailed") return t("uploadError");
    if (result.code === "unauthenticated" || result.code === "forbidden") return t("unauthorized");
    return t("submitError");
  };

  const onSubmit = (values: ProductFormValues) => {
    const formData = new FormData();

    // Update sends only the fields the admin changed (the API accepts a partial body).
    const textFields = [
      "title",
      "description",
      "price",
      "discount",
      "stock",
      "categoryId",
      "occasionId",
    ] as const;

    textFields
      .filter((field) => !isUpdate || dirtyFields[field])
      .forEach((field) => formData.append(field, values[field]));

    const cover = values.cover?.[0];
    if (cover) formData.append("cover", cover);
    Array.from(values.gallery ?? []).forEach((file) => formData.append("gallery", file));

    startTransition(async () => {
      const result =
        props.mode === "update"
          ? await updateProductAction(props.productId, formData)
          : await createProductAction(formData);

      if (!result.ok) {
        toast.error(getErrorMessage(result));
        return;
      }

      toast.success(t(isUpdate ? "updateSuccess" : "addSuccess"));
      router.push(PRODUCTS_PATH);
      router.refresh();
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Input
        id="title"
        type="text"
        label={t("title")}
        placeholder={t("titlePlaceholder")}
        error={error(errors.title?.message)}
        {...register("title")}
      />

      <Textarea
        id="description"
        label={t("description")}
        placeholder={t("descriptionPlaceholder")}
        error={error(errors.description?.message)}
        {...register("description")}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          id="price"
          type="number"
          step="any"
          label={t("price")}
          placeholder={t("pricePlaceholder")}
          error={error(errors.price?.message)}
          {...register("price")}
        />
        <Input
          id="discount"
          type="number"
          step="any"
          label={t("discount")}
          placeholder={t("discountPlaceholder")}
          error={error(errors.discount?.message)}
          {...register("discount")}
        />
        <Input
          id="priceAfterDiscount"
          type="number"
          step="any"
          label={t("priceAfterDiscount")}
          placeholder={t("priceAfterDiscountPlaceholder")}
          value={priceAfterDiscount}
          readOnly
        />
      </div>

      <Input
        id="stock"
        type="number"
        label={t("stock")}
        placeholder={t("quantityPlaceholder")}
        error={error(errors.stock?.message)}
        {...register("stock")}
      />

      {/* Add page: upload fields. Update page: the current images count as valid (see the buttons below). */}
      {!initial && <ProductImages register={register} errors={errors} />}

      <Controller
        name="categoryId"
        control={control}
        render={({ field }) => (
          <OptionSelect
            id="categoryId"
            label={t("category")}
            placeholder={t("selectOption")}
            value={field.value}
            onChange={field.onChange}
            options={categoryOptions}
            isLoading={categories.isPending}
            isError={categories.isError}
            error={error(errors.categoryId?.message)}
          />
        )}
      />

      <Controller
        name="occasionId"
        control={control}
        render={({ field }) => (
          <OptionSelect
            id="occasionId"
            label={t("occasion")}
            placeholder={t("selectOption")}
            value={field.value}
            onChange={field.onChange}
            options={occasionOptions}
            isLoading={occasions.isPending}
            isError={occasions.isError}
            error={error(errors.occasionId?.message)}
          />
        )}
      />

      {initial && (
        <ImagePreviewButtons coverUrl={initial.coverUrl} galleryUrls={initial.galleryUrls} />
      )}

      <Button
        type="submit"
        disabled={!isValid}
        loading={isPending}
        className="mt-6 h-12 w-full disabled:bg-bg-muted disabled:text-text-muted"
      >
        {t(isUpdate ? "update" : "add")}
      </Button>
    </form>
  );
}
