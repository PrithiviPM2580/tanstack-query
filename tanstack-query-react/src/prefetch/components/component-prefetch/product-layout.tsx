import { noop, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { api } from "@/prefetch/services/api";
import Products from "./products";

const ProductLayout = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    void queryClient
      .query({
        queryKey: ["products"],
        queryFn: api.getProducts,
      })
      .catch(noop);
  }, [queryClient]);

  return <Products />;
};

export default ProductLayout;
