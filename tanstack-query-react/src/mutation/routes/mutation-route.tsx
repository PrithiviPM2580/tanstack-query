import type { RouteObject } from "react-router-dom";
import Post from "../components/mutation/post";

export const mutationRoutes: RouteObject[] = [
  {
    path: "/mutation-post",
    element: <Post />,
  },
];
