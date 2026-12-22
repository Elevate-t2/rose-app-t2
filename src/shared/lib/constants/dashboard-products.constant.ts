export const DASHBOARD_PRODUCTS_PATH = "/dashboard/products";
export const ADD_PRODUCT_PATH = `${DASHBOARD_PRODUCTS_PATH}/add`;

export function getEditProductPath(productId: string) {
  return `${DASHBOARD_PRODUCTS_PATH}/${productId}/edit`;
}

export const PRODUCTS_PAGE_LIMIT = 10;
export const PRODUCTS_MAX_LIMIT = 100;

export const PRODUCTS_SEARCH_PARAM = "search";
export const PRODUCTS_SEARCH_MAX_LENGTH = 100;
export const PRODUCTS_SEARCH_DEBOUNCE_MS = 400;

// Same rule as the overview low stock list: a stock of 5 or less is shown in red.
export const LOW_STOCK_MAX = 5;
export const MAX_RATING = 5;

export const PRODUCTS_SKELETON_ROWS = 6;
