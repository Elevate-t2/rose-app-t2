"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

import { LOGO } from "@/../public/assets";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { dashboardNavItems, isDashboardRouteActive } from "./dashboard-nav.constant";

export function DashboardMobileNav() {
  const pathname = usePathname();
  const t = useTranslations("dashboard");

  const renderNavItem = (item: (typeof dashboardNavItems)[number]) => {
    const Icon = item.icon;
    const isActive = isDashboardRouteActive(pathname, item.href);

    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex min-w-0 flex-1 flex-col items-center gap-1 py-2 text-xs transition-colors",
          isActive ? "font-semibold text-text-primary" : "text-text-soft hover:text-text-plain"
        )}
      >
        <Icon size={20} aria-hidden="true" />
        <span className="max-w-full truncate px-1">{t(`navigation.${item.label}`)}</span>
      </Link>
    );
  };

  return (
    <nav
      aria-label={t("navigation.overview")}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-bg-plain px-2 pb-[env(safe-area-inset-bottom)] pt-2 md:hidden"
    >
      <div className="relative flex items-center justify-around">
        {dashboardNavItems.slice(0, 2).map(renderNavItem)}

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("previewWebsite")}
          className="relative -mt-8 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-bg-plain bg-bg-primary-fade shadow-md"
        >
          <Image
            src={LOGO}
            alt=""
            width={34}
            height={34}
            className="h-8 w-8 object-contain"
          />
        </Link>

        {dashboardNavItems.slice(2).map(renderNavItem)}
      </div>
    </nav>
  );
}
