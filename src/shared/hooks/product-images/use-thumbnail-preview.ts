"use client";

import { useEffect, useState } from "react";

import type { PreviewState } from "@/shared/lib/types/dashboard/product-images";
import { queueThumbnail } from "@/shared/lib/utils/product-images.util";

interface PreviewEntry {
  file: File;
  preview: PreviewState;
}

// Small preview for one chosen file. The object URL is created in the effect and revoked in its cleanup,
// so removal, replacement, unmount and Strict Mode remounts never leave a revoked URL on screen.
export function useThumbnailPreview(file: File): PreviewState {
  // State
  const [entry, setEntry] = useState<PreviewEntry | null>(null);

  // Effects
  useEffect(() => {
    let isCancelled = false;
    let url: string | null = null;

    queueThumbnail(file, () => isCancelled)
      .then((blob) => {
        if (isCancelled || !blob) return;
        url = URL.createObjectURL(blob);
        setEntry({ file, preview: { status: "ready", url } });
      })
      .catch(() => {
        if (!isCancelled) setEntry({ file, preview: { status: "failed" } });
      });

    return () => {
      isCancelled = true;
      if (url) URL.revokeObjectURL(url);
      setEntry(null);
    };
  }, [file]);

  return entry?.file === file ? entry.preview : { status: "loading" };
}
