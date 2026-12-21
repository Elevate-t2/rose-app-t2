"use server";

import { revalidatePath } from "next/cache";

import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import { OCCASIONS_ENDPOINTS } from "@/shared/lib/apis/dashboard/occasions/occasions.endpoint";
import { validateOccasionImageFile } from "@/shared/lib/apis/dashboard/occasions/occasions.schema";
import type {
  CreateOccasionPayload,
  OccasionActionResult,
  OccasionErrorCode,
  UpdateOccasionPayload,
  UploadedOccasionImage,
} from "@/shared/lib/types/dashboard/occasions";
import type { Occasion } from "@/types/product";

function mapMutationErrorCode(
  code: string,
  status?: number,
  message?: string
): OccasionErrorCode {
  if (status === 404) return "notFound";
  if (status === 409) return "linkedToProducts";
  if (status === 403) return "forbidden";

  if (message) {
    const normalized = message.toLowerCase();
    if (
      normalized.includes("product") ||
      normalized.includes("linked") ||
      normalized.includes("associated") ||
      normalized.includes("relation") ||
      normalized.includes("in use")
    ) {
      return "linkedToProducts";
    }
    if (
      normalized.includes("forbidden") ||
      normalized.includes("admin") ||
      normalized.includes("not allowed") ||
      normalized.includes("permission")
    ) {
      return "forbidden";
    }
  }

  if (
    code === "unauthenticated" ||
    code === "network" ||
    code === "badRequest" ||
    code === "notConfigured"
  ) {
    return code;
  }

  return "serverError";
}

function revalidateOccasionRoutes(): void {
  revalidatePath("/", "layout");
}

function normalizeOccasionImageUrl(image: string): string | null {
  const trimmed = image.trim();
  if (!trimmed) return null;

  // Preserve already-absolute URLs.
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  const baseUrl = process.env.API_URL;
  if (!baseUrl) return null;

  try {
    // Use origin only to avoid duplicating API base path segments (e.g. /api).
    const origin = new URL(baseUrl).origin;
    const path = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
    return `${origin}${path}`;
  } catch {
    return null;
  }
}

export async function uploadOccasionImageAction(
  formData: FormData
): Promise<OccasionActionResult<UploadedOccasionImage>> {
  const file = formData.get("image");

  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: "validation" };
  }

  const validationError = validateOccasionImageFile(file);
  if (validationError) {
    return { ok: false, error: validationError };
  }

  const uploadBody = new FormData();
  uploadBody.append("image", file);

  const result = await authorizedFetch<UploadedOccasionImage>(
    OCCASIONS_ENDPOINTS.UPLOAD_IMAGE,
    {
      method: "POST",
      body: uploadBody,
    }
  );

  if (!result.ok) {
    return {
      ok: false,
      error: mapMutationErrorCode(result.code, result.status, result.message),
      message: result.message,
    };
  }

  if (!result.data?.url) {
    return { ok: false, error: "serverError" };
  }

  return { ok: true, data: { url: result.data.url } };
}

export async function createOccasionAction(
  payload: CreateOccasionPayload
): Promise<OccasionActionResult<Occasion>> {
  const title = payload.title.trim();
  const description = payload.description?.trim() ?? "";
  const image = normalizeOccasionImageUrl(payload.image);

  if (!title || !image) {
    return { ok: false, error: "validation" };
  }

  // Description is optional; omit it when blank to avoid backend validation failures on empty strings.
  // Contract (Swagger) expects title/description/image only; do not send unsupported keys.
  const body: Record<string, string> = {
    title,
    image,
    ...(description ? { description } : {}),
  };

  const result = await authorizedFetch<{ occasion?: Occasion } | Occasion>(
    OCCASIONS_ENDPOINTS.CREATE,
    {
      method: "POST",
      body: JSON.stringify(body),
    }
  );

  if (!result.ok) {
    return {
      ok: false,
      error: mapMutationErrorCode(result.code, result.status, result.message),
      message: result.message,
    };
  }

  const created =
    result.data && typeof result.data === "object" && "occasion" in result.data && result.data.occasion
      ? result.data.occasion
      : (result.data as Occasion);

  revalidateOccasionRoutes();

  return { ok: true, data: created };
}

export async function updateOccasionAction(
  id: string,
  payload: UpdateOccasionPayload
): Promise<OccasionActionResult<Occasion>> {
  const occasionId = id.trim();
  if (!occasionId) {
    return { ok: false, error: "notFound" };
  }

  const body: Record<string, string> = {};

  if (payload.title !== undefined) {
    const trimmedTitle = payload.title.trim();
    if (!trimmedTitle) {
      return { ok: false, error: "validation" };
    }
    body.title = trimmedTitle;
  }

  if (payload.description !== undefined) {
    body.description = payload.description.trim();
  }

  if (payload.image !== undefined) {
    const normalizedImage = normalizeOccasionImageUrl(payload.image);
    if (!normalizedImage) {
      return { ok: false, error: "validation" };
    }
    body.image = normalizedImage;
  }

  if (Object.keys(body).length === 0) {
    return { ok: false, error: "validation" };
  }

  const result = await authorizedFetch<{ occasion?: Occasion } | Occasion>(
    OCCASIONS_ENDPOINTS.UPDATE(occasionId),
    {
      method: "PATCH",
      body: JSON.stringify(body),
    }
  );

  if (!result.ok) {
    return {
      ok: false,
      error: mapMutationErrorCode(result.code, result.status, result.message),
      message: result.message,
    };
  }

  const updated =
    result.data && typeof result.data === "object" && "occasion" in result.data && result.data.occasion
      ? result.data.occasion
      : (result.data as Occasion);

  revalidateOccasionRoutes();

  return { ok: true, data: updated };
}

export async function deleteOccasionAction(id: string): Promise<OccasionActionResult> {
  const occasionId = id.trim();
  if (!occasionId) {
    return { ok: false, error: "notFound" };
  }

  const result = await authorizedFetch<unknown>(OCCASIONS_ENDPOINTS.DELETE(occasionId), {
    method: "DELETE",
  });

  if (!result.ok) {
    return {
      ok: false,
      error: mapMutationErrorCode(result.code, result.status, result.message),
      message: result.message,
    };
  }

  revalidateOccasionRoutes();

  return { ok: true, data: undefined };
}
