import type { ReactNode } from "react";

import { dashboardFontClassName } from "@/shared/lib/fonts/dashboard.font";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

type ListCardProps = {
  title: string;
  titleId: string;
  gapClassName?: string;
  children: ReactNode;
};

export function ListCard({ title, titleId, gapClassName = "gap-6", children }: ListCardProps) {
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "flex h-full min-h-0 w-full flex-col rounded-2xl bg-bg-plain p-6",
        dashboardFontClassName,
        gapClassName
      )}
    >
      <h2 id={titleId} className="text-2xl leading-none font-semibold text-text-plain">
        {title}
      </h2>

      {children}
    </section>
  );
}
