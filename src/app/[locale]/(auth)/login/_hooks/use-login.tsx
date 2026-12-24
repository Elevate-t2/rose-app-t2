"use client";

import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

import type { LoginFormValues } from "../_schemas/login.schema";

function getSafeCallbackUrl(callbackUrl: string | null, locale: string) {
  if (!callbackUrl || !callbackUrl.startsWith("/") || callbackUrl.startsWith("//") || callbackUrl.includes("\\")) {
    return `/${locale}`;
  }

  try {
    const resolvedUrl = new URL(callbackUrl, window.location.origin);
    return resolvedUrl.origin === window.location.origin ? callbackUrl : `/${locale}`;
  } catch {
    return `/${locale}`;
  }
}

export default function useLogin() {
  const locale = useLocale();
  const t = useTranslations("Login");

  return useMutation({
    mutationFn: async (values: LoginFormValues) => {
      const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");

      const response = await signIn("credentials", {
        username: values.username,
        password: values.password,
        redirect: false,
        callbackUrl: getSafeCallbackUrl(callbackUrl, locale),
      });

      if (!response?.ok || response.error) {
        throw new Error(t("invalidCredentials"));
      }

      return response;
    },

    onSuccess: (response) => {
      window.location.assign(response.url || `/${locale}`);
    },
  });
}
