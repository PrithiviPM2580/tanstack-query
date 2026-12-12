import type { FilteredProducts, Product } from "./types";

export const api = {
  getFilteredProducts: async (filter: FilteredProducts): Promise<Product[]> => {
    const response = await fetch(
      `https://dummyjson.com/products?sortBy=${filter.sortBy}&order=${filter.order}`,
    );

    if (!response.ok) throw new Error("Failed to fetch products");

    const data = await response.json();

    return data.products as Product[];
  },
};
