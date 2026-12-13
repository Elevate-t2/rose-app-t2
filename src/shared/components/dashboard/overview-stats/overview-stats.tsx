import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { AllCategoriesCard } from "./all-categories-card";
import { LowStockCard } from "./low-stock-card";
import { StatCards } from "./stat-cards";
import { TopSellingCard } from "./top-selling-card";

export function OverviewStats({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col gap-6 lg:h-81.5 lg:flex-row">
        <StatCards className="lg:w-122.5 lg:shrink-0" />
        <AllCategoriesCard className="lg:min-w-0 lg:flex-1" />
      </div>

      <div className="grid gap-6 lg:h-110.75 lg:grid-cols-2">
        <TopSellingCard />
        <LowStockCard />
      </div>
    </div>
  );
}
