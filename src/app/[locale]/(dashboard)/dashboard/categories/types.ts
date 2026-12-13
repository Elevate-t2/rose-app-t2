export type Category = {
  immutable: boolean | undefined;
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  createdAt: string;
  updatedAt: string;
  subCategories: { id: string; title: string }[];
  _count: { products: number };
};


export type CategoriesResponse = {
  status: boolean;
  code: number;
  payload: {
    data: Category[];
    metadata: { page: number; limit: number; total: number; totalPages: number };
  };
};

export type ActionResult = { success: boolean; message: string };