"use client";

import { Fragment } from "react";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

interface DashboardBreadcrumbProps {
  pathname: string;
}

interface BreadcrumbItem {
  segment: string;
  href: string;
  label: string;
}

const navigationSegments = new Set(["categories", "occasions", "products"]);
const labelSegments = new Set(["add", "new", "edit", "account"]);

export function DashboardBreadcrumb({ pathname }: DashboardBreadcrumbProps) {
  const t = useTranslations("dashboard");
  const segments = pathname.split("/").filter(Boolean);
  const childSegments = segments.slice(1);

  const visibleItems = childSegments
    .map<BreadcrumbItem | null>((segment, index) => {
      const href = `/dashboard/${childSegments.slice(0, index + 1).join("/")}`;

      if (labelSegments.has(segment)) {
        return { segment, href, label: t(`breadcrumbLabels.${segment}`) };
      }

      if (navigationSegments.has(segment)) {
        return { segment, href, label: t(`navigation.${segment}`) };
      }

      return null;
    })
    .filter((item): item is BreadcrumbItem => item !== null);

  return (
    <nav aria-label={t("breadcrumb")} className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
      <Link
        href="/dashboard"
        aria-current={visibleItems.length === 0 ? "page" : undefined}
        className={
          visibleItems.length === 0
            ? "text-sm font-semibold text-text-primary"
            : "text-sm font-medium text-text-soft transition-colors hover:text-text-plain"
        }
      >
        {t("breadcrumbRoot")}
      </Link>

      {visibleItems.map(({ segment, href, label }, index) => {
        const isLast = index === visibleItems.length - 1;

        return (
          <Fragment key={`${segment}-${index}`}>
            <ChevronRight
              size={16}
              aria-hidden="true"
              className="shrink-0 text-text-soft rtl:rotate-180"
            />

            {isLast ? (
              <span aria-current="page" className="truncate text-sm font-semibold text-text-primary">
                {label}
              </span>
            ) : (
              <Link
                href={href}
                className="truncate text-sm font-medium text-text-soft transition-colors hover:text-text-plain"
              >
                {label}
              </Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
