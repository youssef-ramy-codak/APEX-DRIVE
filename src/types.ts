export type Language = 'ar' | 'en';
export type Theme = 'dark' | 'light';
export type CurrencyCode = 'USD' | 'SAR' | 'AED' | 'EGP' | 'EUR' | 'TRY';

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  engine: string;
  vin?: string;
}

export interface ProductSpecification {
  labelAr: string;
  labelEn: string;
  valueAr: string;
  valueEn: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  commentAr: string;
  commentEn: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  brand: string;
  category: string;
  subCategory?: string;
  partNumber: string;
  oemNumber: string;
  priceUSD: number;
  originalPriceUSD?: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stockQuantity: number;
  images: string[];
  descriptionAr: string;
  descriptionEn: string;
  specifications: ProductSpecification[];
  compatibleVehicles: {
    make: string;
    model: string;
    years: string;
  }[];
  isBestSeller?: boolean;
  isFeatured?: boolean;
  isDeal?: boolean;
  isFlashDeal?: boolean;
  dealEndsInHours?: number;
  discountPercentage?: number;
  featuresAr?: string[];
  featuresEn?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVehicle?: Vehicle;
}

export interface OrderItem {
  productId: string;
  nameAr: string;
  nameEn: string;
  brand: string;
  partNumber: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'Shipped' | 'Processing' | 'Cancelled';
  statusAr: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: CurrencyCode;
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    apartment?: string;
    city: string;
    country: string;
    state: string;
    postalCode: string;
  };
  deliveryMethod: string;
  paymentMethod: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  country: string;
  state: string;
  postalCode: string;
}

export interface FilterState {
  category: string;
  subCategory?: string;
  minPrice: number;
  maxPrice: number;
  brands: string[];
  minRating: number;
  inStockOnly: boolean;
  searchQuery: string;
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleYear?: string;
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export type ActiveView = 
  | 'home'
  | 'shop'
  | 'product'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'account'
  | 'wishlist'
  | 'brands'
  | 'deals'
  | 'about'
  | 'contact'
  | 'order-success';
