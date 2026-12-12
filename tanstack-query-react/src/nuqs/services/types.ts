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

export interface FilteredProducts {
  sortBy: "price" | "rating" | "title";
  order: "asc" | "desc";
}
