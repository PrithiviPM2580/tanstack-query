import type { RouteObject } from "react-router-dom";
import AllProduct from "../components/all-products";
import SearchProducts from "../components/search-products";
import SortProducts from "../components/sort-products";
import PaginationProducts from "../components/pagination-products";
import InfiniteProducts from "../components/infinite-products";
import ProductsInitialData from "../components/initial-data/products";
import GetProductInitalData from "../components/initial-data/get-product";
import ProductsPlaceholderData from "../components/placeholder-data/products";
import GetProductPlaceholderData from "../components/placeholder-data/get-product";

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
    element: <ProductsInitialData />,
  },
  {
    path: "/initial-data-product/:id",
    element: <GetProductInitalData />,
  },
  {
    path: "/placeholder-data-product/",
    element: <ProductsPlaceholderData />,
  },
  {
    path: "/placeholder-data-product/:id",
    element: <GetProductPlaceholderData />,
  },
];
