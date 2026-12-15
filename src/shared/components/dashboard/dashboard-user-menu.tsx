"use client";

import Image from "next/image";
import { Ellipsis, LogOut, Menu, UserRound } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { DASHBOARD_ACCOUNT_PATH } from "./dashboard-nav.constant";

interface DashboardUserMenuProps {
  variant?: "sidebar" | "header";
}

const AVATAR_COLOR_PALETTE = [
  "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
  "bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300",
  "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300",
  "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300",
  "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
  "bg-cyan-100 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300",
  "bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
] as const;

function getUserAvatarColor(seed: string): string {
  const normalized = seed.trim().toLowerCase();
  if (!normalized) {
    return AVATAR_COLOR_PALETTE[0];
  }

  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i += 1) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  return AVATAR_COLOR_PALETTE[(hash >>> 0) % AVATAR_COLOR_PALETTE.length];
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
  const avatarColorClass = getUserAvatarColor(userEmail || session?.user?.username || displayName);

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
    <div
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
        avatarColorClass
      )}
    >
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
        <Link href={DASHBOARD_ACCOUNT_PATH} className="flex w-full cursor-pointer items-center gap-3">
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
