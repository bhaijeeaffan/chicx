import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import productsData from '../data/products.json';
import { CartItem, Category, Product, ToastItem, UserSession } from '../types';

export interface RouteInfo {
  path: string;
  query: URLSearchParams;
}

interface StoreContextValue {
  products: Product[];
  route: RouteInfo;
  navigate: (to: string) => void;
  // Cart
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartPulse: boolean;
  addToCart: (product: Product, options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  // Wishlist
  wishlist: string[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  // Quick view
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  // Auth
  user: UserSession | null;
  authModalMode: 'login' | 'signup' | null;
  setAuthModalMode: (mode: 'login' | 'signup' | null) => void;
  login: (email: string, name?: string) => void;
  logout: () => void;
  // Category navigation shortcut
  goToCategory: (category: Category) => void;
  // Toasts
  toasts: ToastItem[];
  showToast: (title: string, subtitle?: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'chicx_cart_v1';
const WISHLIST_KEY = 'chicx_wishlist_v1';
const USER_KEY = 'chicx_user_v1';

function parseHashRoute(): RouteInfo {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [rawPath, rawSearch = ''] = raw.split('?');
  const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  return {
    path: normalizedPath === '' ? '/' : normalizedPath,
    query: new URLSearchParams(rawSearch),
  };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const products = productsData as Product[];

  const [route, setRoute] = useState<RouteInfo>(() => parseHashRoute());
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return ['chx-001', 'chx-005'];
  });
  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem(USER_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_KEY);
      }
    } catch {
      // ignore
    }
  }, [user]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, subtitle?: string, tone: ToastItem['tone'] = 'default') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, subtitle, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    },
    []
  );

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    const currentHash = window.location.hash.replace(/^#/, '') || '/';
    if (currentHash === target) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = target;
  }, []);

  const goToCategory = useCallback(
    (category: Category) => {
      navigate(`/shop?category=${encodeURIComponent(category)}`);
    },
    [navigate]
  );

  const addToCart = useCallback(
    (
      product: Product,
      options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }
    ) => {
      const chosenSize = options?.size || product.sizes[Math.min(1, product.sizes.length - 1)] || 'OS';
      const chosenColor = options?.color || product.colors[0]?.name || 'Default';
      const qty = options?.quantity || 1;

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.product.id === product.id &&
            item.size === chosenSize &&
            item.color === chosenColor
        );
        if (idx > -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [...prev, { product, size: chosenSize, color: chosenColor, quantity: qty }];
      });

      setCartPulse(true);
      window.setTimeout(() => setCartPulse(false), 500);
      showToast('Added to bag', `${product.name} · ${chosenSize} / ${chosenColor}`, 'accent');
      if (options?.openDrawer) {
        setIsCartOpen(true);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) =>
        prev.filter((item) => !(item.product.id === productId && item.size === size && item.color === color))
      );
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.size === size && item.color === color
          ? { ...item, quantity }
          : item
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string, size: string, color: string) => {
      setCart((prev) =>
        prev.filter((item) => !(item.product.id === productId && item.size === size && item.color === color))
      );
      showToast('Removed from bag');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast('Removed from saved', product.name);
          return prev.filter((id) => id !== product.id);
        }
        showToast('Saved to wishlist', product.name, 'accent');
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const login = useCallback(
    (email: string, name?: string) => {
      const displayName =
        name?.trim() ||
        email
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
      const session: UserSession = {
        name: displayName,
        email,
        memberSince: '2026',
      };
      setUser(session);
      setAuthModalMode(null);
      showToast(`Welcome, ${displayName}`, 'You are signed in to CHICX.');
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out', 'See you next season.');
  }, [showToast]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      route,
      navigate,
      cart,
      cartCount,
      subtotal,
      isCartOpen,
      setIsCartOpen,
      cartPulse,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted,
      quickViewProduct,
      setQuickViewProduct,
      user,
      authModalMode,
      setAuthModalMode,
      login,
      logout,
      goToCategory,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      products,
      route,
      navigate,
      cart,
      cartCount,
      subtotal,
      isCartOpen,
      cartPulse,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted,
      quickViewProduct,
      user,
      authModalMode,
      login,
      logout,
      goToCategory,
      toasts,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
