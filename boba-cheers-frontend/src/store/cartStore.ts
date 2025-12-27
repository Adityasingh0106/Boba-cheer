import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  productName: string;
  basePrice: number;
  quantity: number;
  customizations: Record<string, any>;
  totalPrice: number;
}

interface CartState {
  items: CartItem[];
  outletId: string | null;
  orderType: 'DINE_IN' | 'TAKEAWAY' | null;
  tableNumber: string | null;

  // Actions
  setOrderContext: (outletId: string, orderType: 'DINE_IN' | 'TAKEAWAY', tableNumber?: string) => void;
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  getTotalAmount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      outletId: null,
      orderType: null,
      tableNumber: null,

      setOrderContext: (outletId, orderType, tableNumber) => {
        set({ outletId, orderType, tableNumber });
      },

      addItem: (item) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (i) => i.productId === item.productId &&
                   JSON.stringify(i.customizations) === JSON.stringify(item.customizations)
          );

          if (existingItemIndex >= 0) {
            // Update quantity if same item with same customizations
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += item.quantity;
            newItems[existingItemIndex].totalPrice =
              newItems[existingItemIndex].basePrice * newItems[existingItemIndex].quantity;
            return { items: newItems };
          } else {
            // Add new item
            return { items: [...state.items, item] };
          }
        });
      },

      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity, totalPrice: item.basePrice * quantity }
              : item
          ),
        }));
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      clearCart: () => {
        set({ items: [], outletId: null, orderType: null, tableNumber: null });
      },

      getTotalAmount: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.totalPrice, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);








