export type PackSize = '500ml' | '1L' | '5L';

export type ProductCategory = 
  | 'Groundnut Oil'
  | 'Coconut Oil'
  | 'Sesame Oil'
  | 'Sunflower Oil'
  | 'Mustard Oil'
  | 'Specialty Oils';

export interface PackOption {
  size: PackSize;
  price: number;
  originalPrice: number;
  stock: number;
  sku: string;
}

export interface NutritionInfo {
  energy: string;
  totalFat: string;
  mufa: string; // Monounsaturated Fatty Acids
  pufa: string; // Polyunsaturated Fatty Acids
  sfa: string;  // Saturated Fatty Acids
  vitaminE: string;
  cholesterol: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  description: string;
  fullDescription: string;
  traditionalMethod: string; // e.g. "Wood pressed in Vaagai wood churner at slow 14 RPM"
  smokePoint: string;
  aroma: string;
  bestFor: string[];
  healthHighlights: string[];
  nutrition: NutritionInfo;
  image: string;
  secondaryImages: string[];
  sizes: PackOption[];
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  inStock: boolean;
  origin: string; // e.g., "Saurashtra, Gujarat" or "Kangeyam, Tamil Nadu"
}

export interface CartItem {
  id: string; // generated unique key: productId + size
  productId: string;
  product: Product;
  size: PackSize;
  quantity: number;
  unitPrice: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  isVerified: boolean;
  addresses: Address[];
  joinedDate: string;
  avatar?: string;
}

export type OrderStatus = 
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type PaymentStatus = 'Paid' | 'Pending' | 'Refunded';

export type PaymentMethod = 'cod' | 'upi' | 'card' | 'netbanking';

export interface OrderItem {
  productId: string;
  name: string;
  size: PackSize;
  quantity: number;
  unitPrice: number;
  image: string;
}

export interface Order {
  id: string; // e.g. "OAK-94812"
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  total: number;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber: string;
  notes?: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  productName: string;
}
