import { useState } from "react";
import { productQueries } from "../services/products/queries";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { PackageCheck, RefreshCw, Star } from "lucide-react";

const PaginationProducts = () => {
  const [page, setPage] = useState(1);
  const limit = 8;
  const skip = (page - 1) * limit;

  const { data, isPlaceholderData, status, error, refetch, isFetching } =
    useQuery({
      ...productQueries.pagination({ limit, skip }),
      placeholderData: keepPreviousData,
    });

  if (status === "pending") {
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

  if (status === "error") {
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

  const totalPages = Math.ceil(data.total / limit);
  const visiblePages = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ).filter(
    (pageNumber) =>
      pageNumber === 1 ||
      pageNumber === totalPages ||
      Math.abs(pageNumber - page) <= 1,
  );
  const pageItems: Array<number | "ellipsis"> = visiblePages.flatMap(
    (pageNumber, index) => {
      const previousPage = visiblePages[index - 1];
      if (previousPage === undefined) return [pageNumber];

      const gap = pageNumber - previousPage;
      if (gap === 2) return [previousPage + 1, pageNumber];
      if (gap > 2) return ["ellipsis", pageNumber];
      return [pageNumber];
    },
  );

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
            <span>{data.products.length} products to explore</span>
            {isFetching && (
              <RefreshCw
                className="ml-1 size-3.5 animate-spin"
                aria-label="Refreshing products"
              />
            )}
          </div>
        </header>

        <section aria-label="Browse products" className="flex flex-col gap-10">
          {data.products.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data.products.map((product) => {
                const discountedPrice =
                  product.price * (1 - product.discountPercentage / 100);

                return (
                  <Card
                    key={product.id}
                    size="sm"
                    className="group gap-0 border-border/70 bg-background transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative m-1.5 mb-0 overflow-hidden rounded-xl bg-muted/50">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        loading="lazy"
                        className="aspect-video w-full object-contain p-2 transition duration-300 group-hover:scale-105"
                      />
                      {product.discountPercentage > 0 && (
                        <span className="absolute top-3 left-3 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
                          -{Math.round(product.discountPercentage)}%
                        </span>
                      )}
                    </div>

                    <CardHeader className="gap-1 pt-2">
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          {product.brand || product.category}
                        </span>
                        <span className="flex shrink-0 items-center gap-1 text-xs font-medium">
                          <Star
                            className="size-3.5 fill-amber-400 text-amber-400"
                            aria-hidden="true"
                          />
                          {product.rating.toFixed(1)}
                        </span>
                      </div>
                      <CardTitle className="line-clamp-1 text-base">
                        {product.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-1 leading-relaxed">
                        {product.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="mt-auto pt-2">
                      <div className="flex items-end justify-between border-t border-border/70 pt-2">
                        <div>
                          <p className="text-lg font-semibold">
                            ${discountedPrice.toFixed(2)}
                          </p>
                          {product.discountPercentage > 0 && (
                            <p className="text-xs text-muted-foreground line-through">
                              ${product.price.toFixed(2)}
                            </p>
                          )}
                        </div>
                        <span
                          className={`text-xs ${
                            product.stock > 0
                              ? "text-muted-foreground"
                              : "font-medium text-destructive"
                          }`}
                        >
                          {product.stock > 0
                            ? `${product.stock} in stock`
                            : "Out of stock"}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="items-center py-12 text-center">
              <CardHeader>
                <CardTitle>Nothing found just yet</CardTitle>
                <CardDescription>
                  Try another search or choose a different category.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  onClick={() => {
                    setPage(1);
                  }}
                >
                  Clear filters
                </Button>
              </CardContent>
            </Card>
          )}
          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                {/* Previous */}
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setPage((prev) => Math.max(prev - 1, 1));
                    }}
                    aria-disabled={page === 1}
                    className={
                      page === 1 ? "pointer-events-none opacity-50" : ""
                    }
                  />
                </PaginationItem>

                {pageItems.map((item, index) =>
                  item === "ellipsis" ? (
                    <PaginationItem key={`ellipsis-${index}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={item}>
                      <PaginationLink
                        href="#"
                        isActive={page === item}
                        onClick={(e) => {
                          e.preventDefault();
                          setPage(item);
                        }}
                      >
                        {item}
                      </PaginationLink>
                    </PaginationItem>
                  ),
                )}

                {/* Next */}
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (!isPlaceholderData) {
                        setPage((prev) => Math.min(prev + 1, totalPages));
                      }
                    }}
                    aria-disabled={page === totalPages || isPlaceholderData}
                    className={
                      page === totalPages || isPlaceholderData
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </section>
      </div>
    </main>
  );
};

export default PaginationProducts;
