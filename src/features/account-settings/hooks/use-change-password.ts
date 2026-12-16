"use client";

import { useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useErrorMessage } from "@/shared/lib/hooks/use-error-message";

import { changePassword } from "../api/change-password";

export function useChangePassword() {
  const t = useTranslations("account.changePassword");
  const getErrorMessage = useErrorMessage();
  const { update } = useSession();

  return useMutation({
    mutationFn: changePassword,
    onSuccess: async () => {
      await update();
      toast.success(t("success"));
    },
    onError: (error: Error) => toast.error(getErrorMessage(error)),
  });
}
