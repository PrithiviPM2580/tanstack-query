import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";
import type { FilteredProducts } from "./types";

export const productQueries = {
  all: () => ["products"] as const,
  getFilteredProducts: (filter: FilteredProducts) =>
    queryOptions({
      queryKey: [
        ...productQueries.all(),
        "filtered",
        { sortBy: filter.sortBy, order: filter.order },
      ] as const,
      queryFn: () => api.getFilteredProducts(filter),
    }),
};
