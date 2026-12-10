"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { navItems } from "../../../lib/constants/navbar.constant";

export function NavMenu() {
  const t = useTranslations("header");
  const pathname = usePathname();

  return (
    <ul className="flex h-16 items-stretch justify-between md:h-12 md:items-center md:justify-center md:gap-6 lg:gap-15">
      {navItems.map(({ key, href, icon: Icon }) => {
        const isActive = pathname === href;

        return (
          <li key={key} className="flex-1 md:flex-none">
            {/* Mobile: icon above label, items share the width. Desktop: inline row */}
            <Link
              href={href}
              className={cn(
                "relative flex h-full flex-col items-center justify-center gap-1 text-xs transition-colors hover:text-primary-foreground/80",
                "md:flex-row md:gap-2 md:text-sm",
                "after:absolute after:bottom-0 after:start-0 after:h-0.5 after:w-full after:bg-bg-secondary after:transition-transform md:after:-bottom-3.5",
                isActive
                  ? "after:scale-x-100 text-pink-200 dark:text-red-950"
                  : "after:scale-x-0"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="capitalize">{t(`nav.${key}`)}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
