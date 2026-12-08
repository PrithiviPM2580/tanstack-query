import { noop, type QueryClient } from "@tanstack/react-query";
import { api } from "./api";

export const prefetch = {
  linkPrefetch: (queryClient: QueryClient) => {
    void queryClient
      .query({
        queryKey: ["products"],
        queryFn: api.getProducts,
      })
      .catch(noop);
  },
};
