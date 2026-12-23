import { ActionError } from "@/shared/lib/errors/action-error";

import { getProfile } from "./get-profile";
import { updateProfileAction } from "./account-settings.actions";
import type { UpdateProfilePayload, UpdateProfileResponse } from "../types/profile";

export async function updateProfile(payload: UpdateProfilePayload): Promise<UpdateProfileResponse> {
  const result = await updateProfileAction(payload);
  if (!result.ok) throw new ActionError(result.code);

  const profile = await getProfile();
  return profile as UpdateProfileResponse;
}
