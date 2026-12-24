"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { useThumbnailPreview } from "@/shared/hooks/product-images/use-thumbnail-preview";

interface NewFileThumbnailProps {
  file: File;
}

// Shows the resized preview of a chosen file, never the full-size file.
export function NewFileThumbnail({ file }: NewFileThumbnailProps) {
  // Hooks
  const preview = useThumbnailPreview(file);

  if (preview.status === "loading") {
    return <span aria-hidden="true" className="block size-full animate-pulse bg-muted" />;
  }

  if (preview.status === "failed") {
    return (
      <span aria-hidden="true" className="grid size-full place-items-center text-text-soft">
        <ImageIcon className="size-6" strokeWidth={1.25} />
      </span>
    );
  }

  return <Image src={preview.url} alt="" fill sizes="64px" unoptimized className="object-cover" />;
}
