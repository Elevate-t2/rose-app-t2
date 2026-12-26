import { z } from "zod";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE_MB } from "@/shared/lib/constants/image-upload";

const BYTES_PER_MB = 1024 * 1024;

type ImageMessages = { invalidType: string; tooLarge: string };

export function createImageFileSchema({ invalidType, tooLarge }: ImageMessages) {
  return z
    .instanceof(File)
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), invalidType)
    .refine((file) => file.size <= MAX_IMAGE_SIZE_MB * BYTES_PER_MB, tooLarge);
}