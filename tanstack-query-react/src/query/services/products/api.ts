import type {
  Product,
  ProductFilter,
  ProductPagination,
  ProductPlaceholder,
} from "./types";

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
  sorting: async (filter: ProductFilter): Promise<Product[]> => {
    const response = await fetch(
      `https://dummyjson.com/products?sortBy=${filter.shortBy}&order=${filter.order}`,
    );

    if (!response.ok) throw new Error("Failed to sort products");
    const data = await response.json();

    return data.products as Product[];
  },
  pagination: async (
    pagination: ProductPagination,
  ): Promise<{ products: Product[]; total: number }> => {
    const response = await fetch(
      `https://dummyjson.com/products?limit=${pagination.limit}&skip=${pagination.skip}`,
    );

    if (!response.ok)
      throw new Error("Failed to fetch products with pagination");
    const data = await response.json();

    return { products: data.products as Product[], total: data.total };
  },
  infinite: async (
    skip: number,
  ): Promise<{ products: Product[]; total: number }> => {
    const response = await fetch(
      `https://dummyjson.com/products?limit=8&skip=${skip}`,
    );

    if (!response.ok)
      throw new Error("Failed to fetch products with infinite pagination");
    const data = await response.json();

    return { products: data.products as Product[], total: data.total };
  },
  initialData: async (id: number): Promise<Product> => {
    const response = await fetch(`https://dummyjson.com/products/${id}`);

    if (!response.ok) throw new Error("Failed to fetch product data");
    const data = await response.json();

    return data as Product;
  },
  placeholderDataAll: async (): Promise<ProductPlaceholder[]> => {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) throw new Error("Failed to fetch products");
    const data = await response.json();

    return data.products.map((product: Product) => ({
      id: product.id,
      title: product.title,
      price: product.price,
      rating: product.rating,
      thumbnail: product.thumbnail,
    })) as ProductPlaceholder[];
  },
  placeholderData: async (id: number): Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 5000)); // Simulate a delay
    const response = await fetch(`https://dummyjson.com/products/${id}`);

    if (!response.ok) throw new Error("Failed to fetch product data");
    const data = await response.json();

    return data as Product;
  },
};
