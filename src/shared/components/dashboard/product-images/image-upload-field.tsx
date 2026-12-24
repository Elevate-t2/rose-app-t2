"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type MouseEvent,
} from "react";
import { ImageIcon, Upload } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  DEFAULT_IMAGE_ACCEPT,
  DEFAULT_IMAGE_MAX_SIZE_BYTES,
} from "@/shared/lib/constants/product-images.constant";
import type {
  FileRejection,
  ImageItem,
  ImageUploadFieldProps,
  ViewerSource,
} from "@/shared/lib/types/dashboard/product-images";
import {
  applyFileSelection,
  createImageId,
  formatMegabytes,
  getImageName,
} from "@/shared/lib/utils/product-images.util";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { Label } from "@/shared/ui/label";

import { CoverDialog } from "./cover-dialog";
import { GalleryDialog } from "./gallery-dialog";
import { ImageThumbnail } from "./image-thumbnail";

type ViewerState = { kind: "closed" } | { kind: "open"; index: number };

interface ErrorLine {
  id: string;
  message: string;
}

function toViewerSource(item: ImageItem): ViewerSource {
  const alt = getImageName(item);
  return item.kind === "new"
    ? { id: item.id, file: item.file, alt }
    : { id: item.id, url: item.url, alt };
}

export function ImageUploadField({
  mode,
  label,
  value,
  onChange,
  onBlur,
  onRemove,
  error,
  required = false,
  disabled = false,
  maxFiles,
  maxSizeBytes = DEFAULT_IMAGE_MAX_SIZE_BYTES,
  accept = DEFAULT_IMAGE_ACCEPT,
  className,
}: ImageUploadFieldProps) {
  // Translation
  const t = useTranslations("dashboard.productImages");

  // State
  const [rejections, setRejections] = useState<{ id: string; rejection: FileRejection }[]>([]);
  const [viewer, setViewer] = useState<ViewerState>({ kind: "closed" });

  // Ref
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const removeButtonsRef = useRef(new Map<string, HTMLButtonElement>());
  const pendingFocusIndexRef = useRef<number | null>(null);

  // Hooks
  const inputId = useId();

  // Variables
  const errorId = `${inputId}-error`;
  const items = mode === "single" ? value.slice(0, 1) : value;
  const newItems = items.filter((item) => item.kind === "new");
  const hasExisting = items.some((item) => item.kind === "existing");
  const viewerSources = items.map(toViewerSource);
  const errorLines = getErrorLines();
  const hasError = errorLines.length > 0;
  const isDefaultState = !disabled && !hasError;

  // Functions
  function formatRejection(rejection: FileRejection): string {
    switch (rejection.kind) {
      case "type":
        return t("wrongType", { name: rejection.name });
      case "size":
        return t("tooLarge", { name: rejection.name, size: formatMegabytes(maxSizeBytes) });
      case "duplicate":
        return t("duplicate", { name: rejection.name });
      case "tooMany":
        return t("tooMany", { max: rejection.max });
    }
  }

  // The rejection message wins over the form error until the next clean change.
  function getErrorLines(): ErrorLine[] {
    if (rejections.length > 0) {
      return rejections.map(({ id, rejection }) => ({ id, message: formatRejection(rejection) }));
    }
    return error ? [{ id: "form-error", message: error }] : [];
  }

  const handleFilesChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const files = Array.from(event.target.files ?? []);

    // Reset so the same file can be chosen again after removal.
    event.target.value = "";
    if (files.length === 0) return;

    const result = applyFileSelection({ files, value, mode, accept, maxSizeBytes, maxFiles });
    setRejections(result.rejections.map((rejection) => ({ id: createImageId(), rejection })));

    if (!result.next) return;
    result.removed.forEach((item) => onRemove?.(item));
    onChange(result.next);
  };

  const handleRemove = (item: ImageItem, index: number): void => {
    pendingFocusIndexRef.current = index;
    setRejections([]);
    onChange(value.filter((current) => current.id !== item.id));
    onRemove?.(item);
  };

  const handleBoxClick = (): void => {
    if (!disabled) inputRef.current?.click();
  };

  const handleReviewClick = (event: MouseEvent<HTMLButtonElement>): void => {
    event.stopPropagation();
    setViewer({ kind: "open", index: 0 });
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>): void => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !rootRef.current?.contains(nextTarget)) onBlur?.();
  };

  const setRemoveButtonRef = (id: string) => (node: HTMLButtonElement | null) => {
    if (node) removeButtonsRef.current.set(id, node);
    else removeButtonsRef.current.delete(id);
  };

  // Effects
  useEffect(() => {
    const index = pendingFocusIndexRef.current;
    if (index === null) return;

    // After a removal, keep keyboard users near where they were.
    pendingFocusIndexRef.current = null;
    const target = value[Math.min(index, value.length - 1)];
    const button = target ? removeButtonsRef.current.get(target.id) : undefined;
    (button ?? inputRef.current)?.focus();
  }, [value]);

  return (
    <div
      ref={rootRef}
      onBlur={handleBlur}
      className={cn("flex min-w-0 flex-col gap-1.5", className)}
    >
      {/* Label */}
      <Label
        htmlFor={inputId}
        className={cn(
          "text-sm leading-4.25 font-medium peer-disabled:opacity-100",
          disabled
            ? "text-field-label-disabled"
            : hasError
              ? "text-field-label-error"
              : "text-field-label"
        )}
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-field-label-error">
            {" *"}
          </span>
        )}
      </Label>

      {/* Upload box */}
      <div
        onClick={handleBoxClick}
        className={cn(
          "group flex h-12.5 items-center gap-3 rounded-md border px-4 transition-colors",
          disabled && "cursor-not-allowed border-field-border-disabled bg-field-bg-disabled",
          !disabled && hasError && "cursor-pointer border-field-border-error bg-field-bg",
          isDefaultState &&
            "cursor-pointer border-field-border bg-field-bg hover:border-field-border-hover has-[input:focus-visible]:border-field-border-focus"
        )}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept.join(",")}
          multiple={mode === "multiple"}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-required={required || undefined}
          aria-describedby={hasError ? errorId : undefined}
          onChange={handleFilesChange}
          className="sr-only"
        />

        {/* Box content */}
        {hasExisting && (
          <button
            type="button"
            onClick={handleReviewClick}
            className="flex min-w-0 items-center gap-1 rounded-sm text-xs leading-3.75 text-field-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-field-border-focus"
          >
            <ImageIcon aria-hidden="true" className="size-4.5 shrink-0" strokeWidth={1.25} />
            <span className="truncate">{t("review")}</span>
          </button>
        )}

        {!hasExisting && newItems.length === 1 && (
          <span dir="auto" className="min-w-0 truncate text-xs leading-3.75 text-field-label">
            {getImageName(newItems[0])}
          </span>
        )}

        {!hasExisting && newItems.length > 1 && (
          <span className="min-w-0 truncate text-xs leading-3.75 text-field-label">
            {t("imagesSelected", { count: newItems.length })}
          </span>
        )}

        {/* Upload action (the input above is the real control) */}
        <span
          aria-hidden="true"
          className={cn(
            "ms-auto flex h-7.5 shrink-0 items-center gap-1.5 rounded-md text-sm leading-none whitespace-nowrap transition-colors",
            disabled && "px-2.5 py-1.5 text-field-action-disabled",
            !disabled && hasError && "px-2.5 py-1.5 text-field-action",
            isDefaultState &&
              "text-field-action group-hover:px-2.5 group-hover:text-field-action-hover group-has-[input:focus-visible]:px-2.5 group-has-[input:focus-visible]:text-field-action"
          )}
        >
          <Upload className="size-4.5" strokeWidth={1.67} />
          {t("upload")}
        </span>
      </div>

      {/* Feedback */}
      {hasError && (
        <div
          id={errorId}
          role="alert"
          className="flex flex-col gap-1 text-sm leading-4.25 text-field-error-text"
        >
          {errorLines.map((line) => (
            <p key={line.id}>{line.message}</p>
          ))}
        </div>
      )}

      {/* Thumbnails */}
      {items.length > 0 && (
        <ul className="mt-0.5 flex flex-wrap gap-2">
          {items.map((item, index) => (
            <li key={item.id}>
              <ImageThumbnail
                item={item}
                isDisabled={disabled}
                onOpen={() => setViewer({ kind: "open", index })}
                onRemove={() => handleRemove(item, index)}
                removeButtonRef={setRemoveButtonRef(item.id)}
              />
            </li>
          ))}
        </ul>
      )}

      {/* Viewers */}
      {mode === "single" ? (
        <CoverDialog
          open={viewer.kind === "open"}
          image={viewerSources[0] ?? null}
          onClose={() => setViewer({ kind: "closed" })}
        />
      ) : (
        <GalleryDialog
          open={viewer.kind === "open"}
          images={viewerSources}
          initialIndex={viewer.kind === "open" ? viewer.index : 0}
          onClose={() => setViewer({ kind: "closed" })}
        />
      )}
    </div>
  );
}
