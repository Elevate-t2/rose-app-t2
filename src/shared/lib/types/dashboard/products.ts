export interface DashboardProduct {
  id: string;
  title: string;
  price: number;
  stock: number;
  sales: number;
  rating: number;
  ratingsCount: number;
}

export interface DashboardProductsParams {
  page: number;
  limit: number;
  search: string;
}

export interface DashboardProductsPage {
  products: DashboardProduct[];
  total: number;
}
