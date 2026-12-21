import type { ActionErrorCode } from "@/app/[locale]/account/lib/types/account";
import type { Occasion, PaginationMetadata } from "@/types/product";

export interface OccasionsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface CreateOccasionPayload {
  title: string;
  description?: string;
  image: string;
}

export interface UpdateOccasionPayload {
  title?: string;
  description?: string;
  image?: string;
}

export interface UploadedOccasionImage {
  url: string;
}

export type OccasionErrorCode =
  | ActionErrorCode
  | "notFound"
  | "forbidden"
  | "validation"
  | "invalidImageType"
  | "imageTooLarge"
  | "linkedToProducts"
  | "serverError";

export type OccasionActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: OccasionErrorCode; message?: string };

export interface OccasionsListData {
  data: Occasion[];
  metadata: PaginationMetadata;
}
