import { ActionError } from "@/shared/lib/errors/action-error";

import { getProfileAction } from "./account-settings.actions";
import type { ProfileResponse } from "../types/profile";

export async function getProfile(): Promise<ProfileResponse> {
  const result = await getProfileAction();
  if (!result.ok) throw new ActionError(result.code);

  return {
    status: true,
    code: 200,
    payload: { user: result.data },
  };
}
