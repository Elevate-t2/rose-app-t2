import { ActionError } from "@/shared/lib/errors/action-error";

import { uploadProfileImageAction } from "./account-settings.actions";

export async function uploadProfileImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  const result = await uploadProfileImageAction(formData);
  if (!result.ok) throw new ActionError(result.code);
  return result.data.url;
}
