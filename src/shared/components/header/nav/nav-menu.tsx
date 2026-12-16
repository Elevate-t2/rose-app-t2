"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { navItems } from "../../../lib/constants/navbar.constant";

export function NavMenu() {
  const t = useTranslations("header");
  const pathname = usePathname();

  return (
    <ul className="flex min-h-12 flex-wrap items-center justify-center gap-x-8 gap-y-2 py-2 lg:gap-15">
      {navItems.map(({ key, href, icon: Icon }) => {
        const isActive = pathname === href;

        return (
          <li key={key} className="flex-shrink-0">
            <Link
              href={href}
              className={`relative flex items-center gap-2 text-sm transition-colors hover:text-primary-foreground/80
                  after:absolute after:-bottom-3.5 after:start-0 after:h-0.5 after:w-full after:bg-bg-secondary after:transition-transform
                  ${isActive ? "after:scale-x-100 text-text-secondary-faint" : "after:scale-x-0"}
                `}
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
