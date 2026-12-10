"use client";

import { useTranslations } from "next-intl";

import { ActionError } from "./action-error";

export function useAccountSettingsErrorMessage() {
  const t = useTranslations("account.errors");

  return function getErrorMessage(error: Error): string {
    return t(error instanceof ActionError ? error.code : "unknown");
  };
}
