export interface User {
  firstName: string;
  lastName: string;
  gender: string;
  email: string;
  username: string;
  image: string;
}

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
