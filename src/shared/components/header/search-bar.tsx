"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

import { Input } from "@/shared/ui/input";

export function SearchBar() {
  // Translation
  const t = useTranslations("header");

  const searchParams = useSearchParams();

  return (
    <div className="relative order-last w-full md:order-none md:w-auto md:flex-1">
      <Search className="absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder={t("searchPlaceholder")}
        defaultValue={searchParams.get("q") ?? ""}
        className="h-11 w-full rounded-lg ps-10 pe-4 md:h-13"
      />
    </div>
  );
}
