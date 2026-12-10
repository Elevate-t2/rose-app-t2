"use client";

import Image from "next/image";
import { Ellipsis, LogOut, Menu, UserRound } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

interface DashboardUserMenuProps {
  variant?: "sidebar" | "header";
}

function getInitials(name: string, username?: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return username?.charAt(0).toUpperCase() || "U";
}

export function DashboardUserMenu({ variant = "sidebar" }: DashboardUserMenuProps) {
  const { data: session } = useSession();
  const locale = useLocale();
  const t = useTranslations("dashboard");

  const displayName =
    session?.user?.name?.trim() || session?.user?.username || t("fallbackUser");
  const userEmail = session?.user?.email ?? "";
  const userImage = session?.user?.image;
  const initials = getInitials(session?.user?.name ?? "", session?.user?.username);

  async function handleLogout() {
    await signOut({
      callbackUrl: `/${locale}/login`,
    });
  }

  const avatar = userImage ? (
    <Image
      src={userImage}
      alt={displayName}
      width={36}
      height={36}
      className="h-9 w-9 shrink-0 rounded-full object-cover"
    />
  ) : (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bg-primary-fade text-xs font-semibold text-text-primary">
      {initials}
    </div>
  );

  const menuContent = (
    <DropdownMenuContent
      side={variant === "sidebar" ? "top" : "bottom"}
      align="end"
      className="w-52"
    >
      <DropdownMenuLabel className="truncate text-text-primary">{displayName}</DropdownMenuLabel>
      <DropdownMenuSeparator />

      <DropdownMenuItem asChild>
        <Link href="/account" className="flex w-full cursor-pointer items-center gap-3">
          <UserRound size={16} aria-hidden="true" />
          <span>{variant === "header" ? t("profile") : t("account")}</span>
        </Link>
      </DropdownMenuItem>

      <DropdownMenuItem
        onClick={handleLogout}
        className="cursor-pointer gap-3 text-text-danger focus:bg-bg-danger-fade focus:text-text-danger"
      >
        <LogOut size={16} aria-hidden="true" />
        <span>{t("logout")}</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  );

  if (variant === "header") {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            aria-label={t("userMenu")}
            className="h-auto gap-2 p-1 text-text-default"
          >
            {avatar}
            <Menu size={20} aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        {menuContent}
      </DropdownMenu>
    );
  }

  return (
    <div className="mt-auto border-t border-border pt-4">
      <div className="flex items-center gap-3">
        {avatar}

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-text-plain">{displayName}</p>
          {userEmail && <p className="truncate text-xs text-text-soft">{userEmail}</p>}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("userMenu")}
              className="size-8 rounded-md text-text-soft hover:text-text-plain"
            >
              <Ellipsis size={18} aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          {menuContent}
        </DropdownMenu>
      </div>
    </div>
  );
}
