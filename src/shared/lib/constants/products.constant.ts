export const PRODUCTS_PAGE_SIZE = 12;

// High enough to get every occasion in one request (the API accepts it).
export const OCCASIONS_FILTER_LIMIT = 100;

// Figma: 3 × 302px cards in 954px → 24px column gap; 4 × 364px rows in 1504px → 16px row gap
export const PRODUCTS_GRID_CLASS = "grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3";
