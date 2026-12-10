"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useRouter } from "@/i18n/navigation";

import { updateProfileAction } from "../api/account-settings.actions";
import type { UpdateProfileBody } from "../types/account-settings";
import { ActionError } from "./action-error";

export function useUpdateProfile() {
  const t = useTranslations("account.profile");
  const errorText = useTranslations("account.errors");
  const router = useRouter();

  return useMutation({
    mutationFn: async (body: UpdateProfileBody) => {
      const result = await updateProfileAction(body);
      if (!result.ok) throw new ActionError(result.code);
    },
    onSuccess: () => {
      toast.success(t("saveSuccess"));
      router.refresh();
    },
    onError: (error: Error) => {
      toast.error(errorText(error instanceof ActionError ? error.code : "unknown"));
    },
  });
}
