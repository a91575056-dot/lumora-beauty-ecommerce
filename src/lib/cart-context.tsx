"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/lib/data";

type CartLine = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  pulseKey: number;
  recentlyAdded: Product | null;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  setCartOpen: (isOpen: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [recentlyAdded, setRecentlyAdded] = useState<Product | null>(null);

  const addItem = useCallback((product: Product, quantity = 1) => {
    setLines((currentLines) => {
      const existingLine = currentLines.find((line) => line.product.id === product.id);
      if (existingLine) {
        return currentLines.map((line) =>
          line.product.id === product.id
            ? { ...line, quantity: line.quantity + quantity }
            : line,
        );
      }

      return [...currentLines, { product, quantity }];
    });

    setRecentlyAdded(product);
    setPulseKey((key) => key + 1);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setLines((currentLines) =>
      currentLines
        .map((line) =>
          line.product.id === productId
            ? { ...line, quantity: Math.max(1, quantity) }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setLines((currentLines) =>
      currentLines.filter((line) => line.product.id !== productId),
    );
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  useEffect(() => {
    if (!recentlyAdded) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setRecentlyAdded(null);
    }, 2100);

    return () => window.clearTimeout(timeout);
  }, [recentlyAdded]);

  const totalItems = useMemo(
    () => lines.reduce((sum, line) => sum + line.quantity, 0),
    [lines],
  );

  const subtotal = useMemo(
    () =>
      lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      totalItems,
      subtotal,
      isCartOpen,
      pulseKey,
      recentlyAdded,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      setCartOpen,
    }),
    [
      lines,
      totalItems,
      subtotal,
      isCartOpen,
      pulseKey,
      recentlyAdded,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      setCartOpen,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }

  return context;
};
