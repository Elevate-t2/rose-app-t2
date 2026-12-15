import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";

export type PillTone = "info" | "danger" | "success" | "neutral";

const TONE_CLASS: Record<PillTone, string> = {
  info: "bg-bg-info",
  danger: "bg-bg-danger",
  success: "bg-bg-success",
  neutral: "bg-bg-default",
};

type StatusPillProps = {
  tone: PillTone;
  icon?: LucideIcon;
  children: ReactNode;
};

export function StatusPill({ tone, icon: Icon, children }: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-sm font-medium text-text-inverse",
        TONE_CLASS[tone]
      )}
    >
      {Icon && <Icon aria-hidden="true" className="size-4" />}
      {children}
    </span>
  );
}
