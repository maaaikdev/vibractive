"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type CartLine = { productId: string; size: string; qty: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  add: (productId: string, size: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

/** Minimal client cart: enough to make quick-add real. Swap for your commerce backend. */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const add = useCallback((productId: string, size: string) => {
    setLines((prev) => {
      const hit = prev.find((l) => l.productId === productId && l.size === size);
      if (hit) return prev.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { productId, size, qty: 1 }];
    });
  }, []);

  const value = useMemo(() => ({ lines, add, count: lines.reduce((n, l) => n + l.qty, 0) }), [lines, add]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
