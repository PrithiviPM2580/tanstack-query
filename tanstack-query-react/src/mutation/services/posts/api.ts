import type { CreatePost, Post, Posts } from "./types";

export const postsApi = {
  getAll: async (): Promise<Posts> => {
    const response = await fetch("https://dummyjson.com/posts?limit=8&skip=0");
    if (!response.ok) throw new Error("Failed to fetch posts");
    return (await response.json()) as Posts;
  },
  createPost: async (post: CreatePost): Promise<Post> => {
    const response = await fetch("https://dummyjson.com/posts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });

    if (!response.ok) throw new Error("Failed to create post");

    return (await response.json()) as Post;
  },
};
