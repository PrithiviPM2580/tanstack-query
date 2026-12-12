import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PackageCheck, RefreshCw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { productQueries } from "../services/queries";
import { parseAsStringEnum, useQueryState } from "nuqs";

const NuqsProducts = () => {
  const [sortBy] = useQueryState(
    "sortBy",
    parseAsStringEnum(["title", "price", "rating"]).withDefault("title"),
  );
  const [order] = useQueryState(
    "order",
    parseAsStringEnum(["asc", "desc"]).withDefault("asc"),
  );
  const { data, status, error, isFetching, refetch } = useQuery(
    productQueries.getFilteredProducts({ sortBy, order }),
  );

  if (status === "pending") {
    return (
      <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 h-9 w-56 animate-pulse rounded-lg bg-muted" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <Card key={index} size="sm" className="animate-pulse">
                <CardContent className="space-y-4">
                  <div className="aspect-4/3 rounded-xl bg-muted" />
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
            <CardTitle>We couldn’t load the collection</CardTitle>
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

  const products = data ?? [];

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-5 sm:px-4 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-6 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Thoughtfully picked for you
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              The collection<span className="text-muted-foreground">.</span>
            </h1>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground sm:text-base">
              Good things, all in one place. Find something you’ll love.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <PackageCheck className="size-4" aria-hidden="true" />
            <span>{products.length} products to explore</span>
            {isFetching && (
              <RefreshCw
                className="ml-1 size-3.5 animate-spin"
                aria-label="Refreshing products"
              />
            )}
          </div>
        </header>

        <section aria-label="Browse products" className="flex flex-col gap-10">
          {status === "error" && (
            <Card
              role="alert"
              className="flex-row items-center justify-between gap-4 border-destructive/40 px-4 py-3"
            >
              <div>
                <p className="font-medium">Couldn’t refresh the collection</p>
                <p className="text-sm text-muted-foreground">
                  Showing the products already available. {error.message}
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

          {products.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <Link
                  key={product.id}
                  to={`/placeholder-data-product/${product.id}`}
                  className="h-full rounded-[min(var(--radius-4xl),24px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Card
                    size="sm"
                    className="group h-full gap-0 border-border/70 bg-background transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="m-1.5 mb-0 overflow-hidden rounded-xl bg-muted/50">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        loading="lazy"
                        className="aspect-4/3 w-full object-contain p-5 transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <CardHeader className="gap-2 pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <CardTitle className="line-clamp-2 text-base">
                          {product.title}
                        </CardTitle>
                        <span className="flex shrink-0 items-center gap-1 text-xs font-medium">
                          <Star
                            className="size-3.5 fill-amber-400 text-amber-400"
                            aria-hidden="true"
                          />
                          {product.rating.toFixed(1)}
                        </span>
                      </div>
                    </CardHeader>

                    <CardContent className="mt-auto pt-2">
                      <p className="border-t border-border/70 pt-2 text-lg font-semibold">
                        ${product.price.toFixed(2)}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="items-center py-12 text-center">
              <CardHeader>
                <CardTitle>No products to display</CardTitle>
                <CardDescription>
                  There are no products in this collection yet.
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </section>
      </div>
    </main>
  );
};

export default NuqsProducts;
