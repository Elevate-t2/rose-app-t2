// src/components/layout/page-breadcrumb.tsx
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type Item = { label: string; href?: string };

export function PageBreadcrumb({ items }: { items: Item[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b bg-background px-4 py-3 sm:px-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className="text-muted-foreground hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "font-medium text-primary" : "text-muted-foreground"}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRight className="size-3.5 text-muted-foreground rtl:rotate-180" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}