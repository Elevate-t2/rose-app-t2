import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { LowStockCard } from "./low-stock-card";
import { TopSellingCard } from "./top-selling-card";

// Bottom row of the Overview page (Figma): Top Selling and Low Stock, below the charts.
export function OverviewLists({ className }: { className?: string }) {
    return (
        <div className={cn("grid gap-6 lg:h-110.75 lg:grid-cols-2", className)}>
            <TopSellingCard />
            <LowStockCard />
        </div>
    );
}
