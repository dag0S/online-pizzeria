import { create } from "zustand";

import type { IProduct } from "@/shared/data";

export interface CartItem {
  product: IProduct;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalCount: () => number;
  totalPrice: () => number;
  addItem: (product: IProduct) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  removeItem: (id: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  totalCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
  totalPrice: () =>
    get().items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    ),
  addItem: (product) =>
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id);

      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }

      return {
        items: [...state.items, { product, quantity: 1 }],
      };
    }),
  increase: (id) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i
      ),
    })),
  decrease: (id) =>
    set((state) => ({
      items: state.items
        .map((i) =>
          i.product.id === id ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0),
    })),
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.product.id !== id),
    })),
  clear: () => set({ items: [] }),
}));
