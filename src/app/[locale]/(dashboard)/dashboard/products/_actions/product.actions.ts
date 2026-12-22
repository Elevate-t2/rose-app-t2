"use server";

import { revalidatePath } from "next/cache";

import {
  authorizedRequest,
  type RequestErrorCode,
  type RequestResult,
} from "../__services/authorized-request";

export type ProductActionResult =
  | { ok: true }
  | { ok: false; code: RequestErrorCode | "uploadFailed"; message?: string };

const PRODUCTS_PATH = "/api/products";
const UPLOAD_PATH = "/api/upload";

// Swagger: PATCH /api/products/{id} (Admin only).
const UPDATE_METHOD = "PATCH";

type UploadedImages = { cover?: string; gallery?: string[] };

// POST /api/upload returns a temporary url (valid about an hour), so we upload on submit.
async function uploadImage(file: File): Promise<string | null> {
  const body = new FormData();
  body.append("image", file);

  const result = await authorizedRequest<{ url: string }>(UPLOAD_PATH, { method: "POST", body });
  return result.ok ? result.data.url : null;
}

async function uploadImages(files: File[]): Promise<string[] | null> {
  const urls = await Promise.all(files.map(uploadImage));
  return urls.every((url): url is string => url !== null) ? urls : null;
}

// Empty file inputs arrive as empty files, so we ignore files with no content.
function getFiles(formData: FormData, key: string): File[] {
  return formData
    .getAll(key)
    .filter((item): item is File => item instanceof File && item.size > 0);
}

function getText(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "");
}

// Only the fields that exist in the form data go in the body, so update can send a partial body.
function buildBody(formData: FormData, images: UploadedImages) {
  const has = (key: string) => formData.has(key);

  return {
    ...(has("title") ? { title: getText(formData, "title").trim() } : {}),
    ...(has("description") ? { description: getText(formData, "description").trim() } : {}),
    ...(has("price") ? { price: Number(getText(formData, "price")) } : {}),
    ...(has("stock") ? { stock: Number(getText(formData, "stock")) } : {}),
    ...(has("discount")
      ? { discountType: "PERCENT", discountValue: Number(getText(formData, "discount") || 0) }
      : {}),
    ...(has("categoryId") ? { categoryId: getText(formData, "categoryId") } : {}),
    // TODO: the API rejects `occasion` here ("Unrecognized key"). The occasion link seems to be
    // created by another endpoint, so the selected occasion is not sent yet.
    ...(images.cover ? { cover: images.cover } : {}),
    ...(images.gallery ? { gallery: images.gallery } : {}),
  };
}

function finish(result: RequestResult<unknown>): ProductActionResult {
  if (!result.ok) return { ok: false, code: result.code, message: result.message };

  // Refresh the products list and the public product page.
  revalidatePath("/[locale]/dashboard/products", "page");
  revalidatePath("/[locale]/product/[id]", "page");

  return { ok: true };
}

export async function createProductAction(formData: FormData): Promise<ProductActionResult> {
  const [cover] = getFiles(formData, "cover");
  const galleryFiles = getFiles(formData, "gallery");

  if (!cover || galleryFiles.length === 0) return { ok: false, code: "badRequest" };

  const [coverUrl, galleryUrls] = await Promise.all([
    uploadImage(cover),
    uploadImages(galleryFiles),
  ]);

  if (!coverUrl || !galleryUrls) return { ok: false, code: "uploadFailed" };

  const result = await authorizedRequest(PRODUCTS_PATH, {
    method: "POST",
    body: JSON.stringify(buildBody(formData, { cover: coverUrl, gallery: galleryUrls })),
  });

  return finish(result);
}

// Images are optional here: the ones that already exist stay as they are.
export async function updateProductAction(
  productId: string,
  formData: FormData
): Promise<ProductActionResult> {
  const [cover] = getFiles(formData, "cover");
  const galleryFiles = getFiles(formData, "gallery");

  const images: UploadedImages = {};

  if (cover) {
    const coverUrl = await uploadImage(cover);
    if (!coverUrl) return { ok: false, code: "uploadFailed" };
    images.cover = coverUrl;
  }

  // TODO: confirm in Swagger how the API replaces or removes gallery images.
  if (galleryFiles.length > 0) {
    const galleryUrls = await uploadImages(galleryFiles);
    if (!galleryUrls) return { ok: false, code: "uploadFailed" };
    images.gallery = galleryUrls;
  }

  const result = await authorizedRequest(`${PRODUCTS_PATH}/${encodeURIComponent(productId)}`, {
    method: UPDATE_METHOD,
    body: JSON.stringify(buildBody(formData, images)),
  });

  return finish(result);
}
