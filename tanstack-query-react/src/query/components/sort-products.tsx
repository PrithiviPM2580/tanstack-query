import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PackageCheck, RefreshCw, Search, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { productQueries } from "../services/products/queries";

const sortOptions = [
  {
    label: "Price: low to high",
    value: "price-asc",
    filter: { shortBy: "price", order: "asc" },
  },
  {
    label: "Price: high to low",
    value: "price-desc",
    filter: { shortBy: "price", order: "desc" },
  },
  {
    label: "Title: A to Z",
    value: "title-asc",
    filter: { shortBy: "title", order: "asc" },
  },
  {
    label: "Title: Z to A",
    value: "title-desc",
    filter: { shortBy: "title", order: "desc" },
  },
  {
    label: "Rating: low to high",
    value: "rating-asc",
    filter: { shortBy: "rating", order: "asc" },
  },
  {
    label: "Rating: high to low",
    value: "rating-desc",
    filter: { shortBy: "rating", order: "desc" },
  },
] as const;
type SortOption = (typeof sortOptions)[number];

const SortProducts = () => {
  const [sortOption, setSortOption] = useState<SortOption>(sortOptions[0]);
  const { data, status, error, isFetching, refetch } = useQuery(
    productQueries.sort(sortOption.filter),
  );
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  if (status === "pending") {
    return (
      <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 h-9 w-56 animate-pulse rounded-lg bg-muted" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <Card key={index} className="animate-pulse">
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

  const categories = [
    "all",
    ...new Set(data.map((product) => product.category)),
  ];
  const normalizedSearch = search.trim().toLowerCase();
  const filteredProducts = data.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch =
      `${product.title} ${product.brand} ${product.category}`
        .toLowerCase()
        .includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Thoughtfully picked for you
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              The collection<span className="text-muted-foreground">.</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              Good things, all in one place. Find something you’ll love.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <PackageCheck className="size-4" aria-hidden="true" />
            <span>{data.length} products to explore</span>
            {isFetching && (
              <RefreshCw
                className="ml-1 size-3.5 animate-spin"
                aria-label="Refreshing products"
              />
            )}
          </div>
        </header>

        <section aria-label="Browse products">
          <div className="mb-5 flex flex-col gap-4">
            <div className="w-full items-center justify-between gap-2 sm:flex">
              <label className="relative block w-full sm:max-w-sm">
                <Search
                  className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="h-11 w-full rounded-xl border border-input bg-background pr-4 pl-10 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring/40"
                />
              </label>
              <div>
                <Select
                  value={sortOption.value}
                  onValueChange={(value) => {
                    const selectedOption = sortOptions.find(
                      (option) => option.value === value,
                    );
                    if (selectedOption) setSortOption(selectedOption);
                  }}
                >
                  <SelectTrigger className="w-[180px] rounded-[8px]">
                    <SelectValue placeholder="Sort products" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {sortOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div
              className="flex gap-2 overflow-x-auto pb-1"
              aria-label="Filter by category"
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                const label =
                  category === "all"
                    ? "All products"
                    : category.replaceAll("-", " ");

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isSelected}
                    className={`shrink-0 rounded-full border px-4 py-2 text-sm capitalize transition ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => {
                const discountedPrice =
                  product.price * (1 - product.discountPercentage / 100);

                return (
                  <Card
                    key={product.id}
                    className="group gap-0 border-border/70 bg-background transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative m-2 mb-0 overflow-hidden rounded-xl bg-muted/50">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-contain p-5 transition duration-300 group-hover:scale-105"
                      />
                      {product.discountPercentage > 0 && (
                        <span className="absolute top-3 left-3 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
                          -{Math.round(product.discountPercentage)}%
                        </span>
                      )}
                    </div>

                    <CardHeader className="gap-2 pt-4">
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
                      <CardDescription className="line-clamp-2 min-h-10 leading-relaxed">
                        {product.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="mt-auto pt-4">
                      <div className="flex items-end justify-between border-t border-border/70 pt-4">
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
                    setSearch("");
                    setSelectedCategory("all");
                  }}
                >
                  Clear filters
                </Button>
              </CardContent>
            </Card>
          )}
        </section>
      </div>
    </main>
  );
};

export default SortProducts;
