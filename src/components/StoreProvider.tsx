"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getDictionary, type Dictionary, type Locale } from "@/lib/i18n";
import type { ProductDTO } from "@/lib/catalog-data";

export interface CartItem {
  productId: string;
  slug: string;
  nameFr: string;
  nameAr: string;
  image: string;
  priceTnd: number;
  variantSize: string;
  variantColor: string;
  quantity: number;
  maxStock: number;
}

interface StoreContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  dict: Dictionary;
  theme: "light" | "dark";
  toggleTheme: () => void;
  cart: CartItem[];
  addToCart: (item: CartItem, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotalTnd: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  quickViewProduct: ProductDTO | null;
  setQuickViewProduct: (product: ProductDTO | null) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "mf_cart_v1";
const WISHLIST_STORAGE_KEY = "mf_wishlist_v1";
const LOCALE_STORAGE_KEY = "mf_locale_v1";
const THEME_STORAGE_KEY = "mf_theme_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductDTO | null>(null);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as CartItem[];
        if (Array.isArray(parsed)) setCart(parsed);
      }
      const savedWish = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWish) {
        const parsedWish = JSON.parse(savedWish) as string[];
        if (Array.isArray(parsedWish)) setWishlist(parsedWish);
      }
      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (savedLocale === "ar" || savedLocale === "fr") {
        setLocaleState(savedLocale);
      }
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      }
    } catch {
      // Ignorer les erreurs de stockage local
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    if (hydrated) {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }
  }, [locale, hydrated]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    if (hydrated) {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  }, [theme, hydrated]);

  const setLocale = (loc: Locale) => setLocaleState(loc);
  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const addToCart = (incoming: CartItem, openDrawer = true) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === incoming.productId &&
          i.variantSize === incoming.variantSize &&
          i.variantColor === incoming.variantColor
      );
      if (idx >= 0) {
        const copy = [...prev];
        const current = copy[idx];
        if (current) {
          copy[idx] = {
            ...current,
            quantity: Math.min(current.maxStock, current.quantity + incoming.quantity),
          };
        }
        return copy;
      }
      return [...prev, incoming];
    });
    if (openDrawer) {
      setIsCartDrawerOpen(true);
    }
  };

  const updateCartQuantity = (productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId &&
        item.variantSize === size &&
        item.variantColor === color
          ? { ...item, quantity: Math.min(item.maxStock, quantity) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.variantSize === size &&
            item.variantColor === color
          )
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);
  const cartSubtotalTnd = useMemo(
    () => cart.reduce((sum, i) => sum + i.priceTnd * i.quantity, 0),
    [cart]
  );

  const dict = useMemo(() => getDictionary(locale), [locale]);

  const value: StoreContextValue = {
    locale,
    setLocale,
    dict,
    theme,
    toggleTheme,
    cart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartCount,
    cartSubtotalTnd,
    wishlist,
    toggleWishlist,
    isInWishlist,
    isCartDrawerOpen,
    openCartDrawer: () => setIsCartDrawerOpen(true),
    closeCartDrawer: () => setIsCartDrawerOpen(false),
    quickViewProduct,
    setQuickViewProduct,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore doit être utilisé à l'intérieur de StoreProvider.");
  }
  return ctx;
}
