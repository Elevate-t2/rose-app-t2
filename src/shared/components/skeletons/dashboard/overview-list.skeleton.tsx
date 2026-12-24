import { BarSkeleton } from "@/shared/components/skeletons/shared/bar.skeleton";

const SKELETON_ROW_IDS = ["row-1", "row-2", "row-3", "row-4", "row-5", "row-6"];

export function OverviewListSkeleton({ label }: { label: string }) {
  return (
    <div role="status" className="flex flex-1 flex-col gap-2 overflow-hidden">
      {SKELETON_ROW_IDS.map((rowId) => (
        <BarSkeleton key={rowId} className="h-8 w-full shrink-0 bg-bg-soft" />
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}
