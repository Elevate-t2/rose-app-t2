"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Eye } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import {
  createOccasionSchema,
  OCCASION_DESCRIPTION_MAX_LENGTH,
  OCCASION_IMAGE_ACCEPT,
  updateOccasionSchema,
  type OccasionFormValues,
} from "@/shared/lib/apis/dashboard/occasions/occasions.schema";
import {
  useCreateOccasionMutation,
  useUpdateOccasionMutation,
} from "@/shared/lib/apis/dashboard/occasions/use-occasions-mutations";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import type { Occasion } from "@/types/product";
import { OccasionImagePreviewDialog } from "./occasion-image-preview-dialog";

type OccasionFormProps =
  | {
      mode: "create";
      initialOccasion?: never;
    }
  | {
      mode: "edit";
      initialOccasion: Occasion;
    };

export function OccasionForm({ mode, initialOccasion }: OccasionFormProps) {
  const t = useTranslations("dashboard.occasions");
  const isEditMode = mode === "edit";

  const createMutation = useCreateOccasionMutation();
  const updateMutation = useUpdateOccasionMutation();
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const [selectedFile, setSelectedFile] = useState<File | undefined>(undefined);
  const [objectPreviewUrl, setObjectPreviewUrl] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const previewUrlRef = useRef<string | null>(null);

  const schema = isEditMode ? updateOccasionSchema : createOccasionSchema;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<OccasionFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: initialOccasion?.title ?? "",
      description: initialOccasion?.description ?? "",
      image: undefined,
    },
  });

  const watchedTitle = watch("title");

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  function getValidationMessage(message?: string): string | undefined {
    return message ? t(`validation.${message}`) : undefined;
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const file = event.target.files?.[0];

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }

    if (file) {
      const nextUrl = URL.createObjectURL(file);
      previewUrlRef.current = nextUrl;
      setObjectPreviewUrl(nextUrl);
    } else {
      setObjectPreviewUrl(null);
    }

    setSelectedFile(file);
    setValue("image", file, { shouldValidate: true, shouldDirty: true });
  }

  async function onSubmit(values: OccasionFormValues): Promise<void> {
    if (isSubmitting) return;

    if (!isEditMode) {
      if (!values.image) return;
      await createMutation.mutateAsync({
        title: values.title,
        description: values.description,
        imageFile: values.image,
      });
      return;
    }

    if (!initialOccasion) return;

    const nextTitle = values.title.trim();
    const nextDescription = (values.description ?? "").trim();
    const prevDescription = (initialOccasion.description ?? "").trim();

    const titleChanged = nextTitle !== initialOccasion.title;
    const descriptionChanged = nextDescription !== prevDescription;
    const imageChanged = Boolean(values.image);

    if (!titleChanged && !descriptionChanged && !imageChanged) {
      toast.info(t("messages.noChanges"));
      return;
    }

    await updateMutation.mutateAsync({
      id: initialOccasion.id,
      ...(titleChanged ? { title: nextTitle } : {}),
      ...(descriptionChanged ? { description: nextDescription } : {}),
      ...(values.image ? { imageFile: values.image } : {}),
    });
  }

  const activePreviewUrl = objectPreviewUrl ?? initialOccasion?.image ?? null;

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <Button asChild variant="ghost" size="sm" className="-ms-2 text-text-soft">
          <Link href="/dashboard/occasions">
            <ArrowLeft className="rtl:rotate-180" aria-hidden="true" />
            <span>{t("actions.backToList")}</span>
          </Link>
        </Button>

        <h1 className="text-2xl font-bold text-text-plain">
          {isEditMode && initialOccasion
            ? t("form.editTitle", { title: initialOccasion.title })
            : t("form.createTitle")}
        </h1>

        <p className="text-sm text-text-soft">
          {isEditMode ? t("form.editSubtitle") : t("form.createSubtitle")}
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6 rounded-xl border border-border bg-bg-plain p-6"
      >
        <Input
          label={t("form.titleLabel")}
          placeholder={t("form.titlePlaceholder")}
          disabled={isSubmitting}
          required
          error={getValidationMessage(errors.title?.message)}
          {...register("title")}
        />

        <Textarea
          label={t("form.descriptionLabel")}
          placeholder={t("form.descriptionPlaceholder")}
          disabled={isSubmitting}
          maxLength={OCCASION_DESCRIPTION_MAX_LENGTH}
          showCount
          error={getValidationMessage(errors.description?.message)}
          {...register("description")}
        />

        <div className="space-y-3">
          <Input
            type="file"
            label={t("form.imageLabel")}
            hint={t("form.imageHint")}
            accept={OCCASION_IMAGE_ACCEPT}
            disabled={isSubmitting}
            required={!isEditMode}
            previewProvided={Boolean(activePreviewUrl)}
            onReview={() => setPreviewOpen(true)}
            error={getValidationMessage(errors.image?.message)}
            onChange={handleImageChange}
          />

          {activePreviewUrl && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-bg-subtle p-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-border bg-bg-muted">
                  <Image
                    src={activePreviewUrl}
                    alt={t("form.imagePreviewAlt", {
                      title: watchedTitle || initialOccasion?.title || t("title"),
                    })}
                    fill
                    unoptimized
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <Badge variant={objectPreviewUrl ? "primary" : "subtle"}>
                    {objectPreviewUrl ? t("form.newImageBadge") : t("form.currentImageBadge")}
                  </Badge>
                  {selectedFile && (
                    <p className="truncate text-xs text-text-soft">{selectedFile.name}</p>
                  )}
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPreviewOpen(true)}
              >
                <Eye aria-hidden="true" />
                <span>{t("form.viewImage")}</span>
              </Button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-5">
          <Button asChild variant="subtle" disabled={isSubmitting}>
            <Link href="/dashboard/occasions">{t("actions.cancel")}</Link>
          </Button>

          <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
            {isSubmitting
              ? t("form.submitting")
              : isEditMode
                ? t("form.updateSubmit")
                : t("form.createSubmit")}
          </Button>
        </div>
      </form>

      <OccasionImagePreviewDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        imageUrl={activePreviewUrl}
        title={watchedTitle || initialOccasion?.title || t("title")}
      />
    </section>
  );
}
