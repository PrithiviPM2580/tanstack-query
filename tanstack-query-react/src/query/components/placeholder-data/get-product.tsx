import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { productQueries } from "@/query/services/products/queries";
import {
  type Product,
  type ProductPlaceholder,
  type ProductResult,
} from "@/query/services/products/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  PackageCheck,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

const isFullProduct = (product: ProductResult): product is Product =>
  "description" in product;

const GetProduct = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const {
    data: product,
    status,
    error,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useQuery({
    ...productQueries.placeholderData(Number(id)),

    placeholderData: () => {
      return queryClient
        .getQueryData<
          ProductPlaceholder[]
        >([...productQueries.all(), "placeholderDataAll"])
        ?.find((product) => product.id === Number(id));
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  if (status === "pending") {
    return (
      <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl animate-pulse space-y-8">
          <div className="h-5 w-32 rounded bg-muted" />
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="aspect-square rounded-2xl bg-muted" />
            <div className="space-y-5 py-4">
              <div className="h-10 w-3/4 rounded bg-muted" />
              <div className="h-5 w-40 rounded bg-muted" />
              <div className="h-24 rounded bg-muted" />
            </div>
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
            <CardTitle>Couldn't load this product</CardTitle>{" "}
            <CardDescription>{error.message}</CardDescription>{" "}
          </CardHeader>
          <CardContent className="flex justify-center gap-3">
            <Button onClick={() => void refetch()} disabled={isFetching}>
              <RefreshCw className={isFetching ? "animate-spin" : ""} /> Try
              again
            </Button>
            <Button
              variant="outline"
              render={<Link to="/products">Go back</Link>}
            />
          </CardContent>
        </Card>
      </main>
    );
  }

  if (isPlaceholderData && !isFullProduct(product)) {
    return (
      <main className="min-h-screen bg-muted/30 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <Button
              variant="ghost"
              size="sm"
              render={
                <Link to="/placeholder-data-product">
                  <ArrowLeft className="size-4" />
                  Back to collection
                </Link>
              }
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-2xl border border-border/70 bg-background p-4 sm:p-8">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="aspect-square w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-5">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {product.title}
              </h1>
              <div className="flex items-center gap-1.5">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-medium">
                  {product.rating.toFixed(1)}
                </span>
              </div>
              <p className="text-3xl font-semibold">
                ${product.price.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!isFullProduct(product)) {
    return (
      <main className="grid min-h-screen place-items-center bg-muted/30 px-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle>Product details are unavailable</CardTitle>
            <CardDescription>
              The full product details were not returned.
            </CardDescription>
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

  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back navigation */}
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            render={
              <Link to="/placeholder-data-product">
                <ArrowLeft className="size-4" />
                Back to collection
              </Link>
            }
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Product Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border/70 bg-background p-4 sm:p-8">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="aspect-square w-full object-contain"
              />

              {product.discountPercentage > 0 && (
                <span className="absolute top-7 left-7 rounded-full bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground">
                  Save {Math.round(product.discountPercentage)}%
                </span>
              )}
            </div>

            {/* Additional product images */}
            {product.images?.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.images.slice(0, 4).map((image, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-border/70 bg-background p-2"
                  >
                    <img
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      className="aspect-square w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <div className="mb-5">
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                {product.brand || product.category}
              </p>

              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                {product.title}
                <span className="text-muted-foreground">.</span>
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium">
                    {product.rating.toFixed(1)}
                  </span>
                </div>

                <span className="text-sm text-muted-foreground">
                  {4} reviews
                </span>

                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="border-y border-border/70 py-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-semibold">
                  ${discountedPrice.toFixed(2)}
                </span>

                {product.discountPercentage > 0 && (
                  <span className="text-lg text-muted-foreground line-through">
                    ${product.price.toFixed(2)}
                  </span>
                )}
              </div>

              {product.discountPercentage > 0 && (
                <p className="mt-1 text-sm text-green-600">
                  You save ${(product.price - discountedPrice).toFixed(2)}
                </p>
              )}
            </div>

            {/* Description */}
            <div className="py-6">
              <h2 className="mb-3 text-sm font-semibold">
                Product description
              </h2>
              <p className="text-sm leading-7 text-muted-foreground">
                {product.description}
              </p>
            </div>

            {/* Stock */}
            <div className="mb-6 flex items-center gap-2">
              <PackageCheck className="size-5 text-muted-foreground" />
              <span
                className={`text-sm font-medium ${
                  product.stock > 0 ? "text-green-600" : "text-destructive"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} items available in stock`
                  : "Currently out of stock"}
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="flex-1"
                disabled={product.stock <= 0}
              >
                <ShoppingBag className="size-4" />
                Add to cart
              </Button>

              <Button
                size="lg"
                variant="outline"
                render={<Link to="/products">Continue shopping</Link>}
              />
            </div>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border/70 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <Truck className="size-5 shrink-0 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  Fast delivery
                </span>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck className="size-5 shrink-0 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  Secure payment
                </span>
              </div>

              <div className="flex items-center gap-3">
                <RotateCcw className="size-5 shrink-0 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  Easy returns
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default GetProduct;
