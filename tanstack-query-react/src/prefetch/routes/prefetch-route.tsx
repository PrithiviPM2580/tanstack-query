import type { RouteObject } from "react-router-dom";
import Products from "../components/component-prefetch/products";
import LinkButton from "../components/link-prefetch/link";
import PrefetchProducts from "../components/link-prefetch/products";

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
];
