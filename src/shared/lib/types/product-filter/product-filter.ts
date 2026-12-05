export const DEFAULT_MIN_PRICE = 0;
export const DEFAULT_MAX_PRICE = 1_000_000;

export type ProductFilters = {
    categoryId: string | null;
    occasionId: string | null;
    rating: number | null;
    minPrice: number;
    maxPrice: number;
};