// Props contract shared with the Products Add/Update ticket. Change only with the consumer owner's approval.

export type ImageItem =
  { kind: "existing"; id: string; url: string } | { kind: "new"; id: string; file: File };

export type ImageUploadMode = "single" | "multiple";

export interface ImageUploadFieldProps {
  mode: ImageUploadMode;
  label: string;
  /** Existing server images and new files live in the same list. */
  value: ImageItem[];
  onChange: (next: ImageItem[]) => void;
  onBlur?: () => void;
  onRemove?: (item: ImageItem) => void;
  /** Error from React Hook Form. */
  error?: string;
  required?: boolean;
  disabled?: boolean;
  /** Multiple mode only. */
  maxFiles?: number;
  /** Default 5 * 1024 * 1024. */
  maxSizeBytes?: number;
  /** Default image/jpeg, image/png, image/gif, image/webp. */
  accept?: string[];
  className?: string;
}

export interface ViewerImage {
  id: string;
  url: string;
  alt: string;
}

export interface CoverDialogProps {
  open: boolean;
  image: ViewerImage | null;
  onClose: () => void;
}

export interface GalleryDialogProps {
  open: boolean;
  images: ViewerImage[];
  initialIndex?: number;
  onClose: () => void;
}

export type FileRejection =
  | { kind: "type"; name: string }
  | { kind: "size"; name: string }
  | { kind: "duplicate"; name: string }
  | { kind: "tooMany"; max: number };

export interface FileSelectionResult {
  /** `null` when nothing was added, so `onChange` must not be called. */
  next: ImageItem[] | null;
  removed: ImageItem[];
  rejections: FileRejection[];
}

/** Internal: the upload field also shows chosen files, which have no URL until displayed. */
export type ViewerSource = ViewerImage | { id: string; file: File; alt: string };

export type PreviewState =
  { status: "loading" } | { status: "ready"; url: string } | { status: "failed" };
