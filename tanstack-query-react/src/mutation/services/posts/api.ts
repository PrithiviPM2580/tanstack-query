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

    const createdPost = (await response.json()) as Partial<Post>;
    if (typeof createdPost.id !== "number") {
      throw new Error("The create post response did not include a post ID");
    }

    return {
      ...post,
      id: createdPost.id,
      reactions: createdPost.reactions ?? { likes: 0, dislikes: 0 },
      views: createdPost.views ?? 0,
    };
  },
};
