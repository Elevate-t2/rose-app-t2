"use client";

import { useState, type ReactNode } from "react";

import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";

interface FiltersCollapsibleProps {
    children: ReactNode;
}

// Collapsed toggle below lg (Amazon/Noon pattern); always open on desktop
export function FiltersCollapsible({ children }: FiltersCollapsibleProps) {
    // Translation
    const t = useTranslations("filters");

    // State
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            {/* Toggle (mobile/tablet only) */}
            <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex h-12 w-full items-center justify-between rounded-lg border border-border-subtle bg-bg-plain px-4 text-base font-semibold text-text-plain lg:hidden"
            >
                <span className="flex items-center gap-2">
                    <SlidersHorizontal className="size-4" aria-hidden="true" />
                    {t("toggle")}
                </span>
                <ChevronDown
                    className={cn("size-4 transition-transform", isOpen && "rotate-180")}
                    aria-hidden="true"
                />
            </button>

            {/* Filters */}
            <div className={cn("pt-4 lg:block lg:pt-0", isOpen ? "block" : "hidden")}>{children}</div>
        </div>
    );
}
