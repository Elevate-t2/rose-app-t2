"use server";

import { authorizedFetch } from "@/shared/lib/server/authorized-fetch";
import type { ActionDataResult, ActionResult } from "@/shared/lib/types/action";

import type { ChangePasswordPayload } from "../types/change-password";
import type { UpdateProfilePayload, UserProfile } from "../types/profile";
import { ACCOUNT_SETTINGS_ENDPOINTS } from "./endpoints";

export async function getProfileAction(): Promise<ActionDataResult<UserProfile>> {
  const result = await authorizedFetch<{ user: UserProfile }>(ACCOUNT_SETTINGS_ENDPOINTS.profile);

  return result.ok ? { ok: true, data: result.data.user } : result;
}

export async function updateProfileAction(payload: UpdateProfilePayload): Promise<ActionResult> {
  const result = await authorizedFetch<UserProfile>(ACCOUNT_SETTINGS_ENDPOINTS.profile, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  return result.ok ? { ok: true } : result;
}

export async function uploadProfileImageAction(
  formData: FormData
): Promise<ActionDataResult<{ url: string }>> {
  return authorizedFetch<{ url: string }>(ACCOUNT_SETTINGS_ENDPOINTS.upload, {
    method: "POST",
    body: formData,
  });
}

export async function changePasswordAction(payload: ChangePasswordPayload): Promise<ActionResult> {
  const result = await authorizedFetch<undefined>(ACCOUNT_SETTINGS_ENDPOINTS.changePassword, {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return result.ok ? { ok: true } : result;
}

export async function deleteAccountAction(): Promise<ActionResult> {
  const result = await authorizedFetch<undefined>(ACCOUNT_SETTINGS_ENDPOINTS.deleteAccount, {
    method: "DELETE",
  });

  return result.ok ? { ok: true } : result;
}
