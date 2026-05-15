import { createContext } from 'react';

import type { Product } from '@/data/products';

export type CartLine = {
  product: Product;
  quantity: number;
};

export type CartContextValue = {
  lines: CartLine[];
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  clear: () => void;
  itemCount: number;
  subtotalCents: number;
};

export const CartContext = createContext<CartContextValue | null>(null);
