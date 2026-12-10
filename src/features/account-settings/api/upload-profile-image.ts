
import type { UploadImageResponse } from "../types/profile";

export async function uploadProfileImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch("/api/account/upload", {
    method: "POST",
    body: formData,
  });

  const text = await response.text();

  if (!text.trim()) {
    throw new Error(
      `Upload API returned an empty response. Status: ${response.status}`
    );
  }

  let data: UploadImageResponse & { message?: string };

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Upload API returned an invalid JSON response.");
  }

  if (!response.ok || !data.status) {
    throw new Error(data.message || "Image upload failed.");
  }

  if (!data.payload?.url) {
    throw new Error("Image URL was not returned.");
  }

  return data.payload.url;
}
