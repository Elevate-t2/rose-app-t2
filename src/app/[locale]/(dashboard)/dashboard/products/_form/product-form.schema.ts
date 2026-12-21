import { z } from "zod";

// Inputs give strings, so the form keeps strings and we convert on submit.
const isEmpty = (value: string) => value.trim() === "";

// Runs in the browser only (FileList does not exist on the server).
const isFileList = (value: unknown): value is FileList =>
  typeof FileList !== "undefined" && value instanceof FileList;

const hasFiles = (value: unknown) => isFileList(value) && value.length > 0;

// In update mode the product already has images, so choosing new ones is optional.
const optionalFiles = (value: unknown) => value === undefined || isFileList(value);

// In update mode the file inputs are not on the page, so the key is missing: it must be optional.
const imageField = (required: boolean, message: string) =>
  required ? z.custom<FileList>(hasFiles, message) : z.custom<FileList>(optionalFiles, message).optional();

export function createProductFormSchema({ requireImages }: { requireImages: boolean }) {
  return z.object({
    title: z.string().trim().min(1, "titleRequired"),
    description: z.string().trim().min(1, "descriptionRequired"),
    price: z.string().refine((value) => !isEmpty(value) && Number(value) > 0, "priceInvalid"),
    discount: z
      .string()
      .refine(
        (value) => isEmpty(value) || (Number(value) >= 0 && Number(value) <= 100),
        "discountInvalid"
      ),
    stock: z
      .string()
      .refine(
        (value) => !isEmpty(value) && Number.isInteger(Number(value)) && Number(value) >= 0,
        "quantityRequired"
      ),
    cover: imageField(requireImages, "coverRequired"),
    gallery: imageField(requireImages, "galleryRequired"),
    categoryId: z.string().min(1, "categoryRequired"),
    occasionId: z.string().min(1, "occasionRequired"),
  });
}

export const addProductSchema = createProductFormSchema({ requireImages: true });
export const updateProductSchema = createProductFormSchema({ requireImages: false });

export type ProductFormValues = z.infer<typeof addProductSchema>;

// What the update page loads from the API to fill the form.
export type ProductFormTextValues = Omit<ProductFormValues, "cover" | "gallery">;

export type ProductFormInitial = {
  values: ProductFormTextValues;
  coverUrl: string | null;
  galleryUrls: string[];
};
