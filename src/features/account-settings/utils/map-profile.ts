
import { ProfileFormValues } from "../schemas/profile.schema";
import type { UserProfile } from "../types/profile";


export function mapProfileToFormValues(
  profile: UserProfile
): ProfileFormValues {
  return {
    firstName: profile.firstName ?? "",
    lastName: profile.lastName ?? "",
    phone: profile.phone ?? "",
  };
}
