"use client";

import { LockKeyhole, LogOut, UserRoundPen } from "lucide-react";
import { signOut } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { removeAuthToken } from "@/shared/lib/utils/token.util";

const links = [
  { label: "profile", href: "/account-settings", icon: UserRoundPen },
  {
    label: "changePassword",
    href: "/account-settings/change-password",
    icon: LockKeyhole,
  },
] as const;

export function AccountSidebar() {
  const t = useTranslations("account.sidebar");
  const locale = useLocale();
  const pathname = usePathname();

  async function handleLogout() {
    removeAuthToken();
    await signOut({ redirect: false }).catch(() => null);
    window.location.assign(`/${locale}/login`);
  }

  return (
    <aside className="flex min-h-80 w-full flex-col justify-between rounded-lg bg-bg-subtle p-3 md:w-auto md:shrink-0">
      <nav aria-label={t("label")} className="flex flex-col gap-1.5">
        {links.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-10 items-center gap-2 rounded-md px-3 text-xs transition-colors",
                active ? "bg-bg-inverse text-text-inverse" : "text-text-plain hover:bg-bg-muted"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {t(label)}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="flex h-10 items-center gap-2 rounded-md bg-bg-muted px-3 text-xs text-text-danger transition-colors hover:bg-bg-soft"
      >
        <LogOut className="size-4 shrink-0" aria-hidden="true" />
        {t("logout")}
      </button>
    </aside>
  );
}
