import { getAuthHeader } from "./auth-header";
import { toActionResult } from "./to-action-result";

const UPLOAD_URL = `${process.env.API_URL}/api/upload`;

type UploadResponse = { payload: { url: string } };

export type UploadImageResult =
  | { isSuccess: true; imageUrl: string }
  | { isSuccess: false; apiMessage?: string };

export async function uploadImage(file: File): Promise<UploadImageResult> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(UPLOAD_URL, {
    method: "POST",
    headers: await getAuthHeader(),
    body: formData,
  });

  if (!response.ok) {
    const { apiMessage } = await toActionResult(response);
    return { isSuccess: false, apiMessage };
  }

  const { payload }: UploadResponse = await response.json();
  return { isSuccess: true, imageUrl: payload.url };
}