"use client";

import { User } from "lucide-react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

export function LoginButton() {
  // Translation
  const t = useTranslations("header");

  // Navigation
  const router = useRouter();

  // Hooks
  const { status } = useSession();

  // Variables
  const isAuthenticated = status === "authenticated";

  return (
    <Button
      variant="ghost"
      className="size-10 gap-2 p-0 hover:bg-transparent sm:size-auto sm:px-4 sm:py-2"
      aria-label={isAuthenticated ? t("account") : t("login")}
      onClick={() => router.push(isAuthenticated ? "/account-settings" : "/login")}
    >
      <User className="h-5 w-5" />

      {/* Logged-in users go to their account; the "Login" text is for guests only */}
      {!isAuthenticated && (
        <span className="hidden sm:inline text-base font-normal">{t("login")}</span>
      )}
    </Button>
  );
}
