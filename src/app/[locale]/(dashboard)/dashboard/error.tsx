"use client";

import { DashboardErrorView } from "@/shared/components/dashboard/dashboard-error-view";

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <DashboardErrorView reset={reset} />;
}
