import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";

type ChartCardProps = {
  title: string;
  titleId: string;
  action?: ReactNode;
  className?: string;
  headerClassName?: string;
  children: ReactNode;
};

export function ChartCard({
  title,
  titleId,
  action,
  className,
  headerClassName,
  children,
}: ChartCardProps) {
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "flex min-h-95.25 w-full flex-col justify-between gap-4 rounded-2xl bg-bg-plain p-4",
        className
      )}
    >
      <header className={cn("flex items-center justify-between gap-2", headerClassName)}>
        <h2 id={titleId} className="text-2xl leading-none font-semibold text-text-plain">
          {title}
        </h2>
        {action}
      </header>

      {children}
    </section>
  );
}
