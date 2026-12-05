import { queryOptions, infiniteQueryOptions } from "@tanstack/react-query";
import { productsAPI } from "./api";
import type { ProductFilter, ProductPagination, ProductResult } from "./types";

export const productQueries = {
  all: () => ["products"] as const,
  getAll: () =>
    queryOptions({
      queryKey: [...productQueries.all(), "getAll"] as const,
      queryFn: () => productsAPI.getProducts(),
    }),
  search: (query: string) =>
    queryOptions({
      queryKey: [...productQueries.all(), "search", query] as const,
      queryFn: () => productsAPI.searchProducts(query),
    }),
  browse: (query: string) =>
    queryOptions({
      queryKey: query
        ? ([...productQueries.all(), "search", query] as const)
        : ([...productQueries.all(), "getAll"] as const),
      queryFn: () =>
        query ? productsAPI.searchProducts(query) : productsAPI.getProducts(),
    }),
  sort: (filter: ProductFilter) =>
    queryOptions({
      queryKey: [...productQueries.all(), "sort", filter] as const,
      queryFn: () => productsAPI.sorting(filter),
    }),
  pagination: (pagination: ProductPagination) =>
    queryOptions({
      queryKey: [...productQueries.all(), "pagination", pagination] as const,
      queryFn: () => productsAPI.pagination(pagination),
    }),
  infinite: () =>
    infiniteQueryOptions({
      queryKey: [...productQueries.all(), "infinite"] as const,
      initialPageParam: 0,
      queryFn: ({ pageParam }) => productsAPI.infinite(pageParam),
      getNextPageParam: (lastPage, _allPages, lastPageParam) => {
        const nextSkip = lastPageParam + 8;
        return nextSkip < lastPage.total ? nextSkip : undefined;
      },
    }),
  initialData: (id: number) =>
    queryOptions({
      queryKey: [...productQueries.all(), "initialData", id] as const,
      queryFn: () => productsAPI.initialData(id),
    }),
  placeholderDataAll: () =>
    queryOptions({
      queryKey: [...productQueries.all(), "placeholderDataAll"] as const,
      queryFn: () => productsAPI.placeholderDataAll(),
    }),
  placeholderData: (id: number) =>
    queryOptions({
      queryKey: [...productQueries.all(), "placeholderData", id] as const,
      queryFn: (): Promise<ProductResult> =>
        productsAPI.placeholderData(id),
      enabled: !!id,
    }),
};
