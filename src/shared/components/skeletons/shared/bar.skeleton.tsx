import { cn } from "@/shared/lib/utils/tailwindcn.utils";

export function BarSkeleton({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block animate-pulse rounded-md", className)} />;
}
