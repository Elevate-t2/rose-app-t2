"use client";

import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";

const FIRST_PAGE = 1;

export function useListUrlState() {
  // Navigation
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Variables
  const page = Number(searchParams.get("page")) || FIRST_PAGE;
  const search = searchParams.get("search") ?? "";

  // Functions
  const setSearch = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set("search", value);
    else params.delete("search");
    params.delete("page");
    router.replace(`${pathname}?${params}`, { scroll: false });
  };

  return { page, search, setSearch };
}