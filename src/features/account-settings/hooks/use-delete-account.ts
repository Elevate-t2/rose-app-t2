"use client";

import { useMutation } from "@tanstack/react-query";
import { signOut } from "next-auth/react";
import { useLocale } from "next-intl";
import { toast } from "sonner";

import { ActionError } from "@/shared/lib/errors/action-error";
import { useErrorMessage } from "@/shared/lib/hooks/use-error-message";

import { deleteAccountAction } from "../api/account-settings.actions";

export function useDeleteAccount() {
  const locale = useLocale();
  const getErrorMessage = useErrorMessage();

  return useMutation({
    mutationFn: async () => {
      const result = await deleteAccountAction();
      if (!result.ok) throw new ActionError(result.code);
    },
    onSuccess: () => signOut({ callbackUrl: `/${locale}/login` }),
    onError: (error: Error) => toast.error(getErrorMessage(error)),
  });
}
