import { api } from "@/prefetch/services/api";
import { noop, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, RefreshCw, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

const QueryFunctionProfile = () => {
  const queryClient = useQueryClient();

  const { data, status, error, isFetching, refetch } = useQuery({
    queryKey: ["users"],
    queryFn: () => {
      void queryClient
        .query({
          queryKey: ["products"],
          queryFn: api.getProducts,
          staleTime: 1000 * 60 * 5, // 5 minutes
        })
        .catch(noop);

      return api.getAllUsers();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  if (status === "pending" && !data) {
    return (
      <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 h-9 w-56 animate-pulse rounded-lg bg-muted" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <Card key={index} className="animate-pulse">
                <CardContent className="flex items-center gap-4">
                  <div className="size-20 rounded-full bg-muted" />
                  <div className="flex-1 space-y-3">
                    <div className="h-4 w-2/3 rounded bg-muted" />
                    <div className="h-4 w-1/2 rounded bg-muted" />
                  </div>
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
            <CardTitle>We couldn’t load the profiles</CardTitle>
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
    <main className="min-h-screen bg-muted/30 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Meet the community
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              User profiles<span className="text-muted-foreground">.</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground sm:text-base">
              Get to know the people in our community.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <UsersRound className="size-4" aria-hidden="true" />
            <span>{data.length} profiles</span>
            {isFetching && (
              <RefreshCw
                className="ml-1 size-3.5 animate-spin"
                aria-label="Refreshing profiles"
              />
            )}
          </div>
        </header>

        {status === "error" && (
          <Card
            role="alert"
            className="mb-6 flex-row items-center justify-between gap-4 border-destructive/40 px-4 py-3"
          >
            <div>
              <p className="font-medium">Couldn’t refresh the profiles</p>
              <p className="text-sm text-muted-foreground">
                Showing the profiles already available. {error.message}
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

        {data.length > 0 ? (
          <section
            aria-label="User profiles"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {data.map((user) => (
              <Card key={user.username} className="h-full">
                <CardHeader className="flex-row items-center gap-4">
                  <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    loading="lazy"
                    className="size-20 rounded-full bg-muted object-cover"
                  />
                  <div className="min-w-0">
                    <CardTitle className="text-lg">
                      {user.firstName} {user.lastName}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      @{user.username}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Email:</span>{" "}
                    {user.email}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Gender:</span>{" "}
                    {user.gender}
                  </p>
                </CardContent>
              </Card>
            ))}
          </section>
        ) : (
          <Card className="items-center py-12 text-center">
            <CardHeader>
              <CardTitle>No profiles to display</CardTitle>
              <CardDescription>
                There are no users in the community yet.
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        <div className="mt-8 flex justify-center">
          <Button
            render={
              <Link to="/query-function-prefetch/products">
                Browse products
                <ArrowRight />
              </Link>
            }
          />
        </div>
      </div>
    </main>
  );
};

export default QueryFunctionProfile;
