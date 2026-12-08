import type { RouteObject } from "react-router-dom";
import Products from "../components/component-prefetch/products";
import LinkButton from "../components/link-prefetch/link";
import PrefetchProducts from "../components/link-prefetch/products";
import ProductLayout from "../components/suspense-prefetch/product-layout";
import QueryFunctionProfile from "../components/query-function-prefetch/profile";
import QueryFunctionProducts from "../components/query-function-prefetch/products";

export const prefetchRoutes: RouteObject[] = [
  {
    path: "/prefetch/products",
    element: <Products />,
  },
  {
    path: "/link-prefetch",
    element: <LinkButton />,
  },
  {
    path: "/link-prefetch/products",
    element: <PrefetchProducts />,
  },
  {
    path: "/suspense-prefetch/products",
    element: <ProductLayout />,
  },
  {
    path: "/query-function-prefetch/users",
    element: <QueryFunctionProfile />,
  },
  {
    path: "/query-function-prefetch/products",
    element: <QueryFunctionProducts />,
  },
];
