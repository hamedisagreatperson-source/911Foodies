import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MenuItem } from '@/types/menu';

export interface CartStoreItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

interface CartStore {
  items: CartStoreItem[];
  addItem: (item: MenuItem, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (menuItem: MenuItem, quantity = 1) => {
        const items = get().items;
        const existing = items.find(i => i.menuItem.id === menuItem.id);

        if (existing) {
          set({
            items: items.map(i =>
              i.menuItem.id === menuItem.id
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          });
        } else {
          set({
            items: [...items, { id: crypto.randomUUID(), menuItem, quantity }],
          });
        }
      },

      removeItem: (itemId: string) => {
        set({ items: get().items.filter(i => i.id !== itemId) });
      },

      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          set({ items: get().items.filter(i => i.id !== itemId) });
        } else {
          set({
            items: get().items.map(i =>
              i.id === itemId ? { ...i, quantity } : i
            ),
          });
        }
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      getTotalPrice: () =>
        get().items.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0),
    }),
    { name: '911foodies-cart' }
  )
);
