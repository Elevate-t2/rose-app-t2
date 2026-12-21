"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

import { LOGO } from "@/../public/assets";
import { Link, usePathname } from "@/i18n/navigation";
import { DashboardBreadcrumb } from "./dashboard-breadcrumb";
import { DashboardUserMenu } from "./dashboard-user-menu";

export function DashboardHeader() {
  const pathname = usePathname();
  const t = useTranslations("dashboard");

  return (
    <header className="sticky top-0 z-40 flex min-h-16 items-center justify-between gap-4 border-b border-border bg-bg-plain px-4 py-3 md:min-h-20 md:px-6 md:py-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Link
          href="/dashboard"
          aria-label={t("navigation.overview")}
          className="shrink-0 md:hidden"
        >
          <Image
            src={LOGO}
            alt={t("logoAlt")}
            width={44}
            height={40}
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>

        <DashboardBreadcrumb pathname={pathname} />
      </div>

      <div className="shrink-0 md:hidden">
        <DashboardUserMenu variant="header" />
      </div>
    </header>
  );
}
