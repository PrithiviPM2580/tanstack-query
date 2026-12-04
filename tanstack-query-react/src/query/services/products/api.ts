import type { Product } from "./types";

export const productsAPI = {
  getProducts: async (): Promise<Product[]> => {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) throw new Error("Failed to fetch products");
    const data = await response.json();

    return data.products as Product[];
  },
  searchProducts: async (query: string): Promise<Product[]> => {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`,
    );

    if (!response.ok) throw new Error("Failed to search products");
    const data = await response.json();

    return data.products as Product[];
  },
};
