"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { changePassword } from "../api/change-password";

export function useChangePassword() {
  const t = useTranslations("account.changePassword");
  const errorText = useTranslations("account.errors");

  return useMutation({
    mutationFn: changePassword,
    onSuccess: () => toast.success(t("success")),
    onError: (error: Error) =>
      toast.error(error.message || errorText("unknown")),
  });
}
