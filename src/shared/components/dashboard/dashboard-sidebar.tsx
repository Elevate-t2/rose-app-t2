"use client";

import Image from "next/image";
import { Flower2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { LOGO } from "@/../public/assets";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { Button } from "@/shared/ui/button";
import { dashboardNavItems, isDashboardRouteActive } from "./dashboard-nav.constant";
import { DashboardUserMenu } from "./dashboard-user-menu";

export function DashboardSidebar() {
  const pathname = usePathname();
  const t = useTranslations("dashboard");

  return (
    <aside className="sticky top-0 flex h-dvh w-64 shrink-0 flex-col overflow-hidden border-e border-border bg-bg-plain p-5">
      <div className="mb-6 flex justify-center">
        <Link href="/dashboard" aria-label={t("navigation.overview")}>
          <Image
            src={LOGO}
            alt={t("logoAlt")}
            width={120}
            height={60}
            priority
            className="h-auto w-28 object-contain"
          />
        </Link>
      </div>

      <Button asChild variant="primary" size="lg" className="mb-5 w-full">
        <Link href="/" target="_blank" rel="noopener noreferrer">
          <Flower2 size={18} aria-hidden="true" />
          <span>{t("previewWebsite")}</span>
        </Link>
      </Button>

      <nav aria-label={t("navigationLabel")} className="flex-1 space-y-1.5">
        {dashboardNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = isDashboardRouteActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                isActive
                  ? "bg-bg-primary-fade text-text-primary"
                  : "text-text-default hover:bg-bg-subtle hover:text-text-plain"
              )}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{t(`navigation.${item.label}`)}</span>
            </Link>
          );
        })}
      </nav>

      <DashboardUserMenu variant="sidebar" />
    </aside>
  );
}
