import type { RouteObject } from "react-router-dom";
import NuqsProducts from "../components/products";

export const nuqsRoutes: RouteObject[] = [
  {
    path: "/nuqs/products",
    element: <NuqsProducts />,
  },
];
