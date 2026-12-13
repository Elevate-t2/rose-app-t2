import { AllCategoriesCard } from "./all-categories-card";
import { LowStockCard } from "./low-stock-card";
import { StatCards } from "./stat-cards";
import { TopSellingCard } from "./top-selling-card";

export function OverviewStats() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:h-81.5 lg:grid-cols-[30.625rem_minmax(0,1fr)]">
        <StatCards />
        <AllCategoriesCard />
      </div>

      <div className="grid gap-6 lg:h-110.75 lg:grid-cols-2">
        <TopSellingCard />
        <LowStockCard />
      </div>
    </div>
  );
}
