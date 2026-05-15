import { useCallback, useMemo, useState, type ReactNode } from 'react';

import {
  CartContext,
  type CartContextValue,
  type CartLine,
} from '@/context/cart-context';
import type { Product } from '@/data/products';

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addProduct = useCallback((product: Product) => {
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.product.id === product.id);
      if (idx === -1) return [...prev, { product, quantity: 1 }];
      const next = [...prev];
      next[idx] = {
        ...next[idx],
        quantity: next[idx].quantity + 1,
      };
      return next;
    });
  }, []);

  const removeProduct = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.product.id !== productId));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = lines.reduce((acc, l) => acc + l.quantity, 0);
    const subtotalCents = lines.reduce(
      (acc, l) => acc + l.product.priceCents * l.quantity,
      0,
    );
    return {
      lines,
      addProduct,
      removeProduct,
      clear,
      itemCount,
      subtotalCents,
    };
  }, [lines, addProduct, removeProduct, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
