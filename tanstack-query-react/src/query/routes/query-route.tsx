import type { RouteObject } from "react-router-dom";
import ALlProduct from "../components/all-products";

export const queryRoutes: RouteObject[] = [
  {
    path: "/all-product",
    element: <ALlProduct />,
  },
];
