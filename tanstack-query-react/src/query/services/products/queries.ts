import { queryOptions } from "@tanstack/react-query";
import { productsAPI } from "./api";

export const productQueries = {
  all: () => ["products"] as const,
  getAll: () =>
    queryOptions({
      queryKey: [...productQueries.all(), "getAll"] as const,
      queryFn: () => productsAPI.getProducts(),
    }),
};
