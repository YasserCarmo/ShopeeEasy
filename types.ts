export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  rating: number;
  sales: number;
  url: string;
  isFlashDeal?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export enum SortOption {
  RELEVANCE = 'relevance',
  TOP_SALES = 'top_sales',
  PRICE_LOW = 'price_low',
  PRICE_HIGH = 'price_high'
}