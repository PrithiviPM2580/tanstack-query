import type { RouteObject } from "react-router-dom";
import AllProduct from "../components/all-products";
import SearchProducts from "../components/search-products";

export const queryRoutes: RouteObject[] = [
  {
    path: "/all-product",
    element: <AllProduct />,
  },
  {
    path: "/search-product",
    element: <SearchProducts />,
  },
];
