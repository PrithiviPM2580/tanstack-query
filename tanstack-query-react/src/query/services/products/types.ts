export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  thumbnail: string;
  images: string[];
  availabilityStatus: string;
}

export type ShortBy = "title" | "price" | "rating";
export type Order = "asc" | "desc";

export interface ProductFilter {
  shortBy: ShortBy;
  order: Order;
}

export interface ProductPagination {
  limit: number;
  skip: number;
}

export type ProductPlaceholder = Pick<
  Product,
  "id" | "title" | "price" | "rating" | "thumbnail"
>;

export type ProductResult = Product | ProductPlaceholder;
