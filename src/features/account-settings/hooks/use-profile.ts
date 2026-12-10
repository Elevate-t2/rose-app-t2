
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getProfile } from "../api/get-profile";
import { updateProfile } from "../api/update-profile";
import { uploadProfileImage } from "../api/upload-profile-image";

import type { UpdateProfilePayload } from "../types/profile";

export const profileQueryKey = ["account", "profile"];

export function useProfile() {
  return useQuery({
    queryKey: profileQueryKey,
    queryFn: getProfile,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) =>
      updateProfile(payload),

    onSuccess: async (data) => {
      queryClient.setQueryData(profileQueryKey, data);
      await queryClient.invalidateQueries({ queryKey: profileQueryKey });
    },
  });
}

export function useUploadProfileImage() {
  return useMutation({
    mutationFn: uploadProfileImage ,
  });
}
