"use client";

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  handleDashboardAuthError,
  shouldRetryQuery,
} from "@/shared/lib/utils/dashboard-auth-error.util";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  // Navigation
  const router = useRouter();

  // State
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error) => handleDashboardAuthError(error, router),
        }),
        mutationCache: new MutationCache({
          onError: (error) => handleDashboardAuthError(error, router),
        }),
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
            retry: shouldRetryQuery,
          },
        },
      })
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
