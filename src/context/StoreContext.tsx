import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { INITIAL_REVIEWS, SAMPLE_TRACKING_ORDERS } from '../data/content';
import { getProductById, PRODUCTS } from '../data/products';
import { AppRoute, CartItem, Order, Product, Review } from '../types/store';

const STORAGE_KEYS = {
  cart: 'hyrah_jewels_cart_v1',
  wishlist: 'hyrah_jewels_wishlist_v1',
  orders: 'hyrah_jewels_orders_v1',
  reviews: 'hyrah_jewels_reviews_v1',
};

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  route: AppRoute;
  navigate: (nextRoute: AppRoute) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  shippingFee: number;
  amountToFreeShipping: number;
  addToCart: (
    product: Product,
    options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }
  ) => void;
  removeFromCart: (key: string) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  orders: Order[];
  placeDemoOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status' | 'courierName' | 'estimatedDelivery' | 'isDemoPreviewOrder'>) => Order;
  findOrderById: (orderId: string) => Order | undefined;
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date' | 'verified'>) => void;
  toast: ToastMessage | null;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function parseHashToRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { page: 'home' };

  const [pathPart, queryPart] = cleaned.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart || '');

  if (segments[0] === 'shop') {
    const col = params.get('collection') as AppRoute extends { collection?: infer C } ? C : never;
    const q = params.get('q') || undefined;
    return { page: 'shop', collection: col || 'all', query: q };
  }
  if (segments[0] === 'product' && segments[1]) {
    return { page: 'product', slug: decodeURIComponent(segments[1]) };
  }
  if (segments[0] === 'checkout') return { page: 'checkout' };
  if (segments[0] === 'wishlist') return { page: 'wishlist' };
  if (segments[0] === 'track') {
    return { page: 'track', orderId: segments[1] ? decodeURIComponent(segments[1]) : undefined };
  }
  if (segments[0] === 'account') return { page: 'account' };
  if (segments[0] === 'contact') return { page: 'contact' };
  if (segments[0] === 'policy') {
    const sec = segments[1];
    if (sec === 'shipping' || sec === 'returns' || sec === 'privacy' || sec === 'terms') {
      return { page: 'policy', section: sec };
    }
    return { page: 'policy', section: 'shipping' };
  }
  return { page: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop': {
      const params = new URLSearchParams();
      if (route.collection && route.collection !== 'all') {
        params.set('collection', route.collection);
      }
      if (route.query) {
        params.set('q', route.query);
      }
      const qs = params.toString();
      return qs ? `#/shop?${qs}` : '#/shop';
    }
    case 'product':
      return `#/product/${encodeURIComponent(route.slug)}`;
    case 'checkout':
      return '#/checkout';
    case 'wishlist':
      return '#/wishlist';
    case 'track':
      return route.orderId ? `#/track/${encodeURIComponent(route.orderId)}` : '#/track';
    case 'account':
      return '#/account';
    case 'contact':
      return '#/contact';
    case 'policy':
      return `#/policy/${route.section}`;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => parseHashToRoute(window.location.hash));
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage<Order[]>(STORAGE_KEYS.orders, [])
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    loadFromStorage<Review[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((current) => (current && current.id === id ? null : current));
    }, 3200);
  };

  const navigate = (nextRoute: AppRoute) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart: StoreContextValue['addToCart'] = (product, options) => {
    const chosenSize = options?.size || product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0];
    const chosenColor = options?.color || product.colors[0]?.name || 'Standard';
    const qty = Math.max(1, options?.quantity ?? 1);
    const key = `${product.id}__${chosenSize}__${chosenColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: Math.min(10, item.quantity + qty) } : item
        );
      }
      return [...prev, { key, productId: product.id, quantity: qty, size: chosenSize, color: chosenColor }];
    });

    if (options?.openDrawer !== false) {
      setCartDrawerOpen(true);
    }
    showToast(`Added ${product.name} (${chosenSize}) to your bag`);
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const updateCartQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(10, quantity) } : item))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = getProductById(productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to wishlist`);
      return [productId, ...prev];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= BRAND_CONFIG.freeShippingThreshold
      ? 0
      : BRAND_CONFIG.standardShippingFee;

  const amountToFreeShipping = Math.max(0, BRAND_CONFIG.freeShippingThreshold - cartSubtotal);

  const placeDemoOrder: StoreContextValue['placeDemoOrder'] = (payload) => {
    const randomNum = Math.floor(2000 + Math.random() * 7900);
    const id = `HYR-2026-${randomNum}`;
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    const estDate = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const newOrder: Order = {
      ...payload,
      id,
      createdAt: `${formattedDate} · Preview Order`,
      status: 'confirmed',
      courierName: 'Pending Courier Dispatch (Frontend Preview Mode)',
      estimatedDelivery: `Est. ${estDate} (2–4 working days across Pakistan)`,
      isDemoPreviewOrder: true,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const findOrderById = (orderId: string) => {
    const normalized = orderId.trim().toUpperCase();
    return (
      orders.find((o) => o.id.toUpperCase() === normalized) ||
      SAMPLE_TRACKING_ORDERS.find((o) => o.id.toUpperCase() === normalized)
    );
  };

  const addReview: StoreContextValue['addReview'] = (reviewInput) => {
    const newReview: Review = {
      ...reviewInput,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      verified: false,
    };
    setReviews((prev) => [newReview, ...prev]);
    showToast('Thank you for sharing your review');
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        cart,
        cartCount,
        cartSubtotal,
        shippingFee,
        amountToFreeShipping,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartDrawerOpen,
        setCartDrawerOpen,
        searchOpen,
        setSearchOpen,
        wishlist,
        toggleWishlist,
        isWishlisted,
        orders,
        placeDemoOrder,
        findOrderById,
        reviews,
        addReview,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
