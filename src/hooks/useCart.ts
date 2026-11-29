import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string; // product id
  slug: string;
  name: string;
  price: number;
  promotionalPrice?: number | null;
  imageUrl?: string;
  quantity: number;
  maxQuantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);
          
          if (existingItem) {
            const newQuantity = existingItem.quantity + (item.quantity || 1);
            return {
              items: state.items.map((i) => 
                i.id === item.id 
                  ? { ...i, quantity: Math.min(newQuantity, i.maxQuantity) } 
                  : i
              ),
            };
          }
          
          return {
            items: [...state.items, { ...item, quantity: item.quantity || 1 }],
          };
        });
      },
      
      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }));
      },
      
      updateQuantity: (id, quantity) => {
        if (quantity < 1) return;
        set((state) => ({
          items: state.items.map((i) => 
            i.id === id 
              ? { ...i, quantity: Math.min(quantity, i.maxQuantity) } 
              : i
          ),
        }));
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getSubtotal: () => {
        return get().items.reduce((total, item) => {
          const price = item.promotionalPrice || item.price;
          return total + (price * item.quantity);
        }, 0);
      },
    }),
    {
      name: 'techused-cart-storage',
    }
  )
);
