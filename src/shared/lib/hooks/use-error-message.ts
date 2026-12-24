"use client";

import { useTranslations } from "next-intl";

import { ActionError } from "../errors/action-error";

export function useErrorMessage() {
  const t = useTranslations("account.errors");

  return (error: unknown): string => t(error instanceof ActionError ? error.code : "unknown");
}
