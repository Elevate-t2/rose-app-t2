import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { AllCategoriesCard } from "./all-categories-card";
import { StatCards } from "./stat-cards";

// Top row of the Overview page (Figma): stat cards and All Categories, above the charts.
export function OverviewSummary({ className }: { className?: string }) {
    return (
        <div className={cn("flex flex-col gap-6 lg:h-81.5 lg:flex-row", className)}>
            <StatCards className="lg:w-122.5 lg:shrink-0" />
            <AllCategoriesCard className="lg:min-w-0 lg:flex-1" />
        </div>
    );
}
