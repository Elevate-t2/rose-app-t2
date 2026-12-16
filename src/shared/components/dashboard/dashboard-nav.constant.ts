import { CalendarDays, LayoutDashboard, Package, Tags } from "lucide-react";

export const DASHBOARD_ACCOUNT_PATH = "/dashboard/account";

export const dashboardNavItems = [
  { label: "overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "categories", href: "/dashboard/categories", icon: Tags },
  { label: "occasions", href: "/dashboard/occasions", icon: CalendarDays },
  { label: "products", href: "/dashboard/products", icon: Package },
] as const;

export function isDashboardRouteActive(pathname: string, href: string): boolean {
  return pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
}
