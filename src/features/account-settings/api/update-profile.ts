
import type {
  UpdateProfilePayload,
  UpdateProfileResponse,
} from "../types/profile";

export async function updateProfile(
  payload: UpdateProfilePayload
): Promise<UpdateProfileResponse> {
  const response = await fetch("/api/account/profile", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const text = await response.text();

  if (!text.trim()) {
    if (!response.ok) {
      throw new Error(`Failed to update profile. Status: ${response.status}`);
    }

    // Some successful update endpoints return 204 with no body. Read the
    // profile again so the query cache receives the server's saved values.
    const profileResponse = await fetch("/api/account/profile", {
      cache: "no-store",
    });
    const profileText = await profileResponse.text();
    if (!profileResponse.ok || !profileText.trim()) {
      throw new Error("Profile was saved, but could not be refreshed.");
    }

    try {
      return JSON.parse(profileText) as UpdateProfileResponse;
    } catch {
      throw new Error("Profile was saved, but the refreshed data was invalid.");
    }
  }

  let data: UpdateProfileResponse & { message?: string };

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Update profile returned invalid JSON.");
  }

  if (!response.ok || !data.status) {
    throw new Error(data.message || "Failed to update profile");
  }

  return data;
}
