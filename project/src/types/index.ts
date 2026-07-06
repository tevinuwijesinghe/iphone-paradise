export type Category =
  | 'iphones'
  | 'ipads'
  | 'apple-watches'
  | 'airpods'
  | 'macbooks'
  | 'chargers'
  | 'cases'
  | 'screen-protectors'
  | 'accessories';

export type Badge = 'new' | 'best-seller' | 'hot-deal' | null;

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  image: string;
  images: string[];
  rating: number;
  reviews: number;
  badge: Badge;
  inStock: boolean;
  color?: string;
  storage?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
}

export interface CategoryInfo {
  id: Category;
  name: string;
  icon: string;
  description: string;
}
