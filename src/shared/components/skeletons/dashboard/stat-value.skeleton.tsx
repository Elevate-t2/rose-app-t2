import { BarSkeleton } from "@/shared/components/skeletons/shared/bar.skeleton";

export function StatValueSkeleton({ label }: { label: string }) {
  return (
    <span role="status" className="block">
      <BarSkeleton className="h-6 w-24 bg-current/15" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
