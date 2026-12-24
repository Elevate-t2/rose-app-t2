import { API_IMAGE_HOST } from "@/shared/lib/constants/image-host.constant";
import type {
  FileRejection,
  FileSelectionResult,
  ImageItem,
  ImageUploadMode,
} from "@/shared/lib/types/dashboard/product-images";

const BYTES_PER_MB = 1024 * 1024;

// Two files are the same when name, size and lastModified all match.
// Duplicates are rejected, so the key is also the id of a new image.
export function getFileKey(file: File): string {
  return `${file.name}::${file.size}::${file.lastModified}`;
}

export function getImageName(item: ImageItem): string {
  if (item.kind === "new") return item.file.name;

  const lastSegment = item.url.split("?")[0].split("/").filter(Boolean).pop() ?? item.url;

  try {
    return decodeURIComponent(lastSegment);
  } catch {
    return lastSegment;
  }
}

// next/image throws for hosts missing from next.config remotePatterns, and cannot optimise blob: URLs.
export function shouldSkipImageOptimization(url: string): boolean {
  if (url.startsWith("/") && !url.startsWith("//")) return false;

  try {
    return new URL(url).hostname !== API_IMAGE_HOST;
  } catch {
    return true;
  }
}

export function formatMegabytes(bytes: number): string {
  return String(Number((bytes / BYTES_PER_MB).toFixed(1)));
}

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

function isPositiveInteger(value: number | undefined): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

interface FileSelectionParams {
  files: File[];
  value: ImageItem[];
  mode: ImageUploadMode;
  accept: string[];
  maxSizeBytes: number;
  maxFiles?: number;
}

// Pure selection rules: type → size → duplicate → max files. Valid files are kept, bad ones reported.
export function applyFileSelection({
  files,
  value,
  mode,
  accept,
  maxSizeBytes,
  maxFiles,
}: FileSelectionParams): FileSelectionResult {
  const candidates = mode === "single" ? files.slice(0, 1) : files;
  const rejections: FileRejection[] = [];
  const seenKeys = new Set(
    value.flatMap((item) => (item.kind === "new" ? [getFileKey(item.file)] : []))
  );
  const accepted: File[] = [];

  for (const file of candidates) {
    const key = getFileKey(file);

    if (!accept.includes(file.type)) rejections.push({ kind: "type", name: file.name });
    else if (file.size > maxSizeBytes) rejections.push({ kind: "size", name: file.name });
    else if (seenKeys.has(key)) rejections.push({ kind: "duplicate", name: file.name });
    else {
      seenKeys.add(key);
      accepted.push(file);
    }
  }

  const toItem = (file: File): ImageItem => ({ kind: "new", id: getFileKey(file), file });

  if (mode === "single") {
    if (accepted.length === 0) return { next: null, removed: [], rejections };
    return { next: [toItem(accepted[0])], removed: value, rejections };
  }

  const limit = isPositiveInteger(maxFiles) ? maxFiles : Number.POSITIVE_INFINITY;
  const room = Math.max(limit - value.length, 0);
  const added = accepted.slice(0, room);

  if (accepted.length > room) rejections.push({ kind: "tooMany", max: limit });
  if (added.length === 0) return { next: null, removed: [], rejections };

  return { next: [...value, ...added.map(toItem)], removed: [], rejections };
}
