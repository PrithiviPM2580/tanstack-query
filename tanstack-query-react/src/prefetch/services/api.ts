import type { Product, User } from "./types";

export const api = {
  getAllUsers: async (): Promise<User[]> => {
    const response = await fetch("https://dummyjson.com/users");

    if (!response.ok) throw new Error("Failed to fetch users");

    const data = await response.json();

    return data.users as User[];
  },
  getProducts: async (): Promise<Product[]> => {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) throw new Error("Failed to fetch products");

    const data = await response.json();

    return data.products as Product[];
  },
};
