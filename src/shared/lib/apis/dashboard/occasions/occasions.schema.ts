import { z } from "zod";

export const ALLOWED_OCCASION_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
] as const;

export const OCCASION_IMAGE_ACCEPT = ALLOWED_OCCASION_IMAGE_TYPES.join(",");
export const MAX_OCCASION_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const OCCASION_DESCRIPTION_MAX_LENGTH = 500;

export function validateOccasionImageFile(
  file: File
): "invalidImageType" | "imageTooLarge" | null {
  if (
    !ALLOWED_OCCASION_IMAGE_TYPES.includes(
      file.type as (typeof ALLOWED_OCCASION_IMAGE_TYPES)[number]
    )
  ) {
    return "invalidImageType";
  }

  if (file.size > MAX_OCCASION_IMAGE_SIZE_BYTES) {
    return "imageTooLarge";
  }

  return null;
}

export function createOccasionFormSchema(requireImage: boolean) {
  return z.object({
    title: z.string().trim().min(1, "titleRequired").max(120, "titleMaxLength"),
    description: z
      .string()
      .trim()
      .max(OCCASION_DESCRIPTION_MAX_LENGTH, "descriptionMaxLength")
      .optional()
      .default(""),
    image: z
      .custom<File | undefined>(
        (value) => value === undefined || (typeof File !== "undefined" && value instanceof File)
      )
      .superRefine((file, ctx) => {
        if (!file) {
          if (requireImage) {
            ctx.addIssue({ code: "custom", message: "imageRequired" });
          }
          return;
        }

        const error = validateOccasionImageFile(file);
        if (error) {
          ctx.addIssue({ code: "custom", message: error });
        }
      }),
  });
}

export const createOccasionSchema = createOccasionFormSchema(true);
export const updateOccasionSchema = createOccasionFormSchema(false);

export type OccasionFormValues = z.input<typeof createOccasionSchema>;
