"use client";

import { Search } from "lucide-react";
import { useDebouncedCallback } from "@/shared/hooks/use-debounced-callback";
import { Input } from "./input";

const SEARCH_DEBOUNCE_MS = 400;

type SearchInputProps = {
  defaultValue: string;
  placeholder: string;
  onSearch: (value: string) => void;
};

export function SearchInput({ defaultValue, placeholder, onSearch }: SearchInputProps) {
  const debouncedSearch = useDebouncedCallback(onSearch, SEARCH_DEBOUNCE_MS);

  return (
    <div className="relative">
      <Search
        aria-hidden
        className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        defaultValue={defaultValue}
        onChange={(event) => debouncedSearch(event.target.value)}
        className="h-10 rounded-lg ps-9"
      />
    </div>
  );
}