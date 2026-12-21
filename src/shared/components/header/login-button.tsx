"use client";

import { LogOut, User, UserRound } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

export function LoginButton() {
  const t = useTranslations("header");
  const tAccount = useTranslations("account.sidebar");
  const locale = useLocale();
  const router = useRouter();
  const { data: session, status } = useSession();

  if (status === "authenticated" && session?.user) {
    const displayName =
      session.user.name?.trim() || session.user.username || tAccount("profile");

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2 hover:bg-transparent">
            <User className="h-5 w-5" />
            <span className="hidden max-w-32 truncate text-base font-normal sm:inline">
              {displayName}
            </span>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel className="truncate text-text-primary">
            {displayName}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuItem asChild>
            <Link href="/account" className="flex w-full cursor-pointer items-center gap-2">
              <UserRound className="size-4" aria-hidden="true" />
              <span>{tAccount("profile")}</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => signOut({ callbackUrl: `/${locale}` })}
            className="cursor-pointer gap-2 text-text-danger focus:bg-bg-danger-fade focus:text-text-danger"
          >
            <LogOut className="size-4" aria-hidden="true" />
            <span>{tAccount("logout")}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Button
      variant="ghost"
      className="gap-2 hover:bg-transparent"
      onClick={() => router.push("/login")}
    >
      <User className="h-5 w-5" />
      <span className="hidden sm:inline text-base font-normal">{t("login")}</span>
    </Button>
  );
}
