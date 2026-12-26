"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { z } from "zod";
import { MAX_IMAGE_SIZE_MB } from "@/shared/lib/constants/image-upload";
import { createImageFileSchema } from "@/shared/lib/schemes/image-file-schema";
const MIN_TITLE_LENGTH = 2;


export function useCategorySchema({ isEdit }: { isEdit: boolean }) {
  const t = useTranslations("DashboardCategories");

  return useMemo(() => {
    const imageSchema = createImageFileSchema({
      invalidType: t("imageInvalidType"),
      tooLarge: t("imageTooLarge", { maxSize: MAX_IMAGE_SIZE_MB }),
    });

    return z
      .object({
        title: z.string().trim().min(MIN_TITLE_LENGTH, t("nameMinLength", { min: MIN_TITLE_LENGTH })),
        image: imageSchema.optional(),
      })
      .refine((values) => isEdit || values.image !== undefined, {
        path: ["image"],
        message: t("imageRequired"),
      });
  }, [isEdit, t]);
}