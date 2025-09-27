export interface User {
  id: string;
  email: string;
  name: string;
  role: 'consumer' | 'merchant';
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  allergies?: string[];
  intolerances?: string[];
  createdAt: Date;
}

export interface Merchant extends User {
  role: 'merchant';
  businessName: string;
  businessType: string;
  verified: boolean;
  rating: number;
}

export interface Consumer extends User {
  role: 'consumer';
  preferences?: {
    maxDistance: number;
    notifications: boolean;
  };
  stats?: {
    mealsSaved: number;
    co2Saved: number;
    moneySaved: number;
  };
}

export interface Product {
  id: string;
  merchantId: string;
  merchantName: string;
  name: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  quantity: number;
  ingredients: string[];
  allergens: string[];
  imageUrl?: string;
  expiryDate: Date;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  category: 'bakery' | 'dairy' | 'meat' | 'vegetables' | 'prepared' | 'other';
  available: boolean;
  createdAt: Date;
}

export interface Order {
  id: string;
  consumerId: string;
  merchantId: string;
  products: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'ready' | 'completed' | 'cancelled';
  pickupTime?: Date;
  createdAt: Date;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const COMMON_ALLERGENS = [
  'gluten',
  'lactose',
  'eggs',
  'nuts',
  'peanuts',
  'soy',
  'fish',
  'shellfish',
  'sesame',
  'celery',
  'mustard',
  'sulphites'
] as const;

export type Allergen = typeof COMMON_ALLERGENS[number];