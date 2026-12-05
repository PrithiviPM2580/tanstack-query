import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Eye, MessageSquareText, RefreshCw, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { postQueries } from "@/mutation/services/posts/queries";
import CreatePost from "./create-post";

const Post = () => {
  const { data, error, status, refetch, isFetching } = useQuery(
    postQueries.getAll(),
  );

  if (status === "pending" && !data) {
    return (
      <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 h-9 w-56 animate-pulse rounded-lg bg-muted" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <Card key={index} size="sm" className="animate-pulse">
                <CardContent className="space-y-4">
                  <div className="aspect-[4/3] rounded-xl bg-muted" />
                  <div className="h-4 w-2/3 rounded bg-muted" />
                  <div className="h-4 w-1/2 rounded bg-muted" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (status === "error" && !data) {
    return (
      <main className="grid min-h-screen place-items-center bg-muted/30 px-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle>We couldn’t load the posts</CardTitle>
            <CardDescription>{error.message}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => void refetch()} disabled={isFetching}>
              <RefreshCw className={isFetching ? "animate-spin" : ""} />
              Try again
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-muted/30 px-4 py-5 sm:px-4 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-6 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Ideas worth sharing
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Posts<span className="text-muted-foreground">.</span>
            </h1>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground sm:text-base">
              Explore what the community is talking about.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <CreatePost />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MessageSquareText className="size-4" aria-hidden="true" />
              <span>{data.total} posts to explore</span>
              {isFetching && (
                <RefreshCw
                  className="ml-1 size-3.5 animate-spin"
                  aria-label="Refreshing posts"
                />
              )}
            </div>
          </div>
        </header>

        <section aria-label="Browse posts" className="flex flex-col gap-10">
          {status === "error" && (
            <Card
              role="alert"
              className="flex-row items-center justify-between gap-4 border-destructive/40 px-4 py-3"
            >
              <div>
                <p className="font-medium">Couldn’t refresh the posts</p>
                <p className="text-sm text-muted-foreground">
                  Showing the posts already available. {error.message}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => void refetch()}
                disabled={isFetching}
              >
                <RefreshCw className={isFetching ? "animate-spin" : ""} />
                Try again
              </Button>
            </Card>
          )}

          {data.posts.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data.posts.map((post) => (
                <Card
                  key={post.id}
                  size="sm"
                  className="h-full gap-0 border-border/70 bg-background transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardHeader className="gap-3">
                    <CardTitle className="line-clamp-2 text-base">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-4 leading-relaxed">
                      {post.body}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="mt-auto space-y-4 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 border-t border-border/70 pt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <ThumbsUp className="size-3.5" aria-hidden="true" />
                        {post.reactions.likes}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Eye className="size-3.5" aria-hidden="true" />
                        {post.views}
                      </span>
                      <span className="ml-auto flex items-center gap-1.5">
                        <MessageSquareText
                          className="size-3.5"
                          aria-hidden="true"
                        />
                        User {post.userId}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="items-center py-12 text-center">
              <CardHeader>
                <CardTitle>No posts to display</CardTitle>
                <CardDescription>
                  There are no posts available right now.
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </section>
      </div>
    </main>
  );
};

export default Post;
