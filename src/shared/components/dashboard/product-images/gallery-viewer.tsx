"use client";

import { useEffect, useState } from "react";

import type { ViewerSource } from "@/shared/lib/types/dashboard/product-images";
import { wrapIndex } from "@/shared/lib/utils/product-images.util";

import { GalleryFooter } from "./gallery-footer";
import { ViewerImageArea } from "./viewer-image-area";

interface GalleryViewerProps {
  sources: ViewerSource[];
  initialIndex?: number;
}

function getStartIndex(initialIndex: number | undefined, total: number): number {
  if (initialIndex === undefined || !Number.isInteger(initialIndex)) return 0;
  return initialIndex >= 0 && initialIndex < total ? initialIndex : 0;
}

// Mounted only while the dialog is open, so every opening starts again at `initialIndex`.
export function GalleryViewer({ sources, initialIndex }: GalleryViewerProps) {
  // State
  const [index, setIndex] = useState(() => getStartIndex(initialIndex, sources.length));

  // Variables
  const total = sources.length;
  const currentIndex = Math.min(index, Math.max(total - 1, 0));
  const current = sources[currentIndex] ?? null;
  const hasNavigation = total > 1;

  // Functions
  const step = (delta: number): void => {
    setIndex((previous) => wrapIndex(Math.min(previous, total - 1) + delta, total));
  };

  // Effects
  useEffect(() => {
    if (!hasNavigation) return;

    // The dialog is modal and traps focus, so a window listener only fires while focus is inside it.
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

      const isRtl = document.documentElement.dir === "rtl";
      const isForward = (event.key === "ArrowRight") !== isRtl;

      event.preventDefault();
      setIndex((previous) =>
        wrapIndex(Math.min(previous, total - 1) + (isForward ? 1 : -1), total)
      );
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasNavigation, total]);

  return (
    <>
      <ViewerImageArea key={current?.id ?? "empty"} source={current} />

      {hasNavigation && (
        <GalleryFooter
          sources={sources}
          currentIndex={currentIndex}
          onSelect={setIndex}
          onPrevious={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </>
  );
}
