"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { deleteAccountAction } from "../api/account-settings.actions";
import { ActionError } from "./action-error";

export function useDeleteAccount() {
  const errorText = useTranslations("account.errors");

  return useMutation({
    mutationFn: async () => {
      const result = await deleteAccountAction();
      if (!result.ok) throw new ActionError(result.code);
    },
    onError: (error: Error) => {
      toast.error(errorText(error instanceof ActionError ? error.code : "unknown"));
    },
  });
}
