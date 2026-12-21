"use client";

import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

import type { LoginFormValues } from "../_schemas/login.schema";

export default function useLogin() {
  const locale = useLocale();
  const t = useTranslations("Login");

  const getErrorMessage = (errorCode?: string | null) => {
    switch (errorCode) {
      case "NETWORK_ERROR":
        return t("networkError");
      case "SERVER_ERROR":
      case "CONFIG_ERROR":
        return t("serverError");
      default:
        return t("invalidCredentials");
    }
  };

  return useMutation({
    mutationFn: async (values: LoginFormValues) => {
      const response = await signIn("credentials", {
        username: values.username,
        password: values.password,
        redirect: false,
        callbackUrl: `/${locale}`,
      });

      if (!response) {
        throw new Error(t("networkError"));
      }

      if (!response.ok || response.error) {
        throw new Error(getErrorMessage(response.error));
      }

      return response;
    },

    onSuccess: (response) => {
      window.location.assign(response.url || `/${locale}`);
    },
  });
}
