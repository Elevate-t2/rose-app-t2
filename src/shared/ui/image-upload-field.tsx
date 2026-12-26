"use client";

import { ImageIcon, Upload } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { ACCEPTED_IMAGE_TYPES } from "@/shared/lib/constants/image-upload";
import { cn } from "../lib/utils/tailwindcn.utils";
import { FormField, getFieldAriaProps } from "./form-field";

type ImageUploadFieldProps = {
  id: string;
  label: string;
  uploadLabel: string;
  viewLabel: string;
  currentImageUrl?: string | null;
  isRequired?: boolean;
  errorMessage?: string;
  onChange: (file: File | undefined) => void;
};

const PILL_CLASSES =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/60 bg-background px-3 text-xs font-medium text-text-info transition-colors hover:bg-bg-info-fade";

export function ImageUploadField({
  id,
  label,
  uploadLabel,
  viewLabel,
  currentImageUrl,
  isRequired,
  errorMessage,
  onChange,
}: ImageUploadFieldProps) {
  // State
  const [selectedFileName, setSelectedFileName] = useState<string>();

  // Functions
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setSelectedFileName(file?.name);
    onChange(file);
  };

  if (currentImageUrl) {
    return (
      <div className="flex justify-end">
        <a
          href={currentImageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={PILL_CLASSES}
        >
          <ImageIcon aria-hidden className="size-3.5" />
          {viewLabel}
        </a>
      </div>
    );
  }

  return (
    <FormField id={id} label={label} isRequired={isRequired} errorMessage={errorMessage}>
      <div className="group">
        <input
          id={id}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          onChange={handleChange}
          className="sr-only"
          {...getFieldAriaProps(id, errorMessage)}
        />
        <label
          htmlFor={id}
          data-invalid={Boolean(errorMessage)}
          className={cn(
            "flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-input bg-background px-3 text-xs data-[invalid=true]:border-destructive",
            "group-has-[input:focus-visible]:ring-2 group-has-[input:focus-visible]:ring-ring",
          )}
        >
          <span className="truncate text-muted-foreground">{selectedFileName}</span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-primary">
            <Upload aria-hidden className="size-3.5" />
            {uploadLabel}
          </span>
        </label>
      </div>
    </FormField>
  );
}