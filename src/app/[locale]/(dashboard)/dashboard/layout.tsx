import type { ReactNode } from "react";

import { DashboardHeader } from "@/shared/components/dashboard/dashboard-header";
import { DashboardMobileNav } from "@/shared/components/dashboard/dashboard-mobile-nav";
import { DashboardSidebar } from "@/shared/components/dashboard/dashboard-sidebar";
import { dashboardFontClassName } from "@/shared/lib/fonts/dashboard.font";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={cn("flex min-h-screen overflow-x-hidden bg-bg-subtle", dashboardFontClassName)}>
      <div className="hidden md:block">
        <DashboardSidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader />

        <main className="min-w-0 flex-1 px-4 py-6 pb-24 md:px-6 md:pb-6">{children}</main>
      </div>

      <DashboardMobileNav />
    </div>
  );
}
