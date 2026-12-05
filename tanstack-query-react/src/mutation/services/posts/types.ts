export interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface Posts {
  posts: Post[];
  total: number;
}

export type CreatePost = Omit<Post, "id" | "views" | "reactions">;
