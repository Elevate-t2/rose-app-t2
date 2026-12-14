"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useErrorMessage } from "@/shared/lib/hooks/use-error-message";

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
  const t = useTranslations("account.profile");
  const getErrorMessage = useErrorMessage();

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => updateProfile(payload),

    onSuccess: async (data) => {
      queryClient.setQueryData(profileQueryKey, data);
      await queryClient.invalidateQueries({ queryKey: profileQueryKey });
      toast.success(t("saveSuccess"));
    },
    onError: (error: Error) => toast.error(getErrorMessage(error)),
  });
}

export function useUploadProfileImage() {
  const getErrorMessage = useErrorMessage();

  return useMutation({
    mutationFn: uploadProfileImage,
    onError: (error: Error) => toast.error(getErrorMessage(error)),
  });
}
