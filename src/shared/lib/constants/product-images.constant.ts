// Limits from Swagger: POST /api/upload accepts jpeg, png, gif and webp up to 5MB per file.
export const DEFAULT_IMAGE_ACCEPT = ["image/jpeg", "image/png", "image/gif", "image/webp"];

export const DEFAULT_IMAGE_MAX_SIZE_BYTES = 5 * 1024 * 1024;

// Thumbnails are 64px tiles; 128px keeps them sharp on 2x screens.
export const THUMBNAIL_WIDTH = 128;

// Above this count the gallery footer shows "3 / 12" instead of dots.
export const GALLERY_MAX_DOTS = 8;
