import type { RouteObject } from "react-router-dom";
import AllProduct from "../components/all-products";
import SearchProducts from "../components/search-products";
import SortProducts from "../components/sort-products";
import PaginationProducts from "../components/pagination-products";
import InfiniteProducts from "../components/infinite-products";
import Products from "../components/get-product/products";
import GetProduct from "../components/get-product/get-product";

export const queryRoutes: RouteObject[] = [
  {
    path: "/all-product",
    element: <AllProduct />,
  },
  {
    path: "/search-product",
    element: <SearchProducts />,
  },
  {
    path: "/sort-product",
    element: <SortProducts />,
  },
  {
    path: "/pagination-product",
    element: <PaginationProducts />,
  },
  {
    path: "/infinite-product",
    element: <InfiniteProducts />,
  },
  {
    path: "/initial-data-product/",
    element: <Products />,
  },
  {
    path: "/initial-data-product/:id",
    element: <GetProduct />,
  },
];
