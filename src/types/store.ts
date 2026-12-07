export type ProductCategory =
  | 'necklaces'
  | 'earrings'
  | 'bangles'
  | 'bridal'
  | 'accessories';

export type CollectionFilter =
  | 'all'
  | 'necklaces'
  | 'earrings'
  | 'bangles'
  | 'bridal'
  | 'accessories'
  | 'new-arrivals'
  | 'best-sellers'
  | 'sale';

export interface ProductGalleryImage {
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
  scaleClass?: string;
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  isOnSale: boolean;
  inStock: boolean;
  stockCount: number;
  sizes: string[];
  colors: ProductColorOption[];
  material: string;
  weightNote: string;
  care: string[];
  description: string;
  highlights: string[];
  deliveryEstimate: string;
  images: ProductGalleryImage[];
}

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  size: string;
  color: string;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  verified: boolean;
  title: string;
  comment: string;
}

export type PaymentMethod = 'cod';

export type OrderStatusStep =
  | 'placed'
  | 'confirmed'
  | 'packed'
  | 'dispatched'
  | 'delivered';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
  image: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatusStep;
  courierName: string;
  estimatedDelivery: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    city: string;
    address: string;
    notes?: string;
  };
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  promoCode?: string;
  total: number;
  items: OrderItemSnapshot[];
  isDemoPreviewOrder: boolean;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'shop'; collection?: CollectionFilter; query?: string }
  | { page: 'product'; slug: string }
  | { page: 'checkout' }
  | { page: 'wishlist' }
  | { page: 'track'; orderId?: string }
  | { page: 'account' }
  | { page: 'contact' }
  | { page: 'policy'; section: 'shipping' | 'returns' | 'privacy' | 'terms' };
