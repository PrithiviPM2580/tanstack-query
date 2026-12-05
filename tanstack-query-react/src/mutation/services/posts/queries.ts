import { queryOptions } from "@tanstack/react-query";
import { postsApi } from "./api";
import type { CreatePost } from "./types";

export const postQueries = {
  all: ["posts"] as const,

  getAll: () =>
    queryOptions({
      queryKey: [...postQueries.all, "getAll"] as const,
      queryFn: postsApi.getAll,
    }),

  createPost: (post: CreatePost) =>
    queryOptions({
      queryKey: [...postQueries.all, "createPost"] as const,
      queryFn: () => postsApi.createPost(post),
    }),
};
