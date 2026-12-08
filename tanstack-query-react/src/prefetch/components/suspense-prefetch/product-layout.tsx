import { usePrefetchQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import { api } from "@/prefetch/services/api";
import SuspenseProducts from "./products";
const ProductLayout = () => {
  usePrefetchQuery({
    queryKey: ["products"],
    queryFn: api.getProducts,
  });

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <SuspenseProducts />
    </Suspense>
  );
};

export default ProductLayout;
