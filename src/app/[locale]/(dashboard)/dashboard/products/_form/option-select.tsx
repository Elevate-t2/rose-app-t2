"use client";

import { useTranslations } from "next-intl";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

export type SelectOption = { value: string; label: string };

type OptionSelectProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  isLoading?: boolean;
  isError?: boolean;
  error?: string;
};

export function OptionSelect({id,label,placeholder,value,onChange,options,isLoading,isError,error,}: OptionSelectProps) {
  const t = useTranslations("dashboardProductForm");

  return (
    <div className="flex w-full flex-col gap-1.5">
      <label
        htmlFor={id}
        className={cn("text-sm font-medium", error ? "text-text-danger" : "text-text-plain")}
      >
        {label}
      </label>

      <Select value={value} onValueChange={onChange} disabled={isLoading}>
        <SelectTrigger
          id={id}
          aria-invalid={Boolean(error)}
          className={cn("h-11 w-full", error && "border-border-danger")}
        >
          <SelectValue placeholder={isLoading ? t("loadingOptions") : placeholder} />
        </SelectTrigger>
        <SelectContent>
          {isError || options.length === 0 ? (
            <p className="px-3 py-2 text-sm text-text-muted">
              {isError ? t("optionsError") : t("noOptions")}
            </p>
          ) : (
            options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>

      {error && (
        <p role="alert" className="text-sm text-text-danger">
          {error}
        </p>
      )}
    </div>
  );
}