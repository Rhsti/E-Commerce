
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist((set) => ({
      cart: [],

      addToCart: (product, quantity) =>
        set((state) => {
          const existingProduct = state.cart.find(
            (item) => item._id === product._id
          );

          if (existingProduct) {
            return {
              cart: state.cart.map((item) =>
                item._id === product._id
                  ? {
                      ...item,
                      quantity: item.quantity + quantity,
                    }
                  : item
              ),
            };
          }
          

          return {
            cart: [...state.cart, { ...product, quantity }],
          };
        }),
        
        increaseQuantity: (id) =>
      set((state) => ({
        cart: state.cart.map((item) =>
          item._id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      })),

    decreaseQuantity: (id) =>
      set((state) => ({
        cart: state.cart.map((item) =>
          item._id === id
            ? {
                ...item,
                quantity: Math.max(1, item.quantity - 1),
              }
            : item
        ),
      })),
      removeFromCart: (id) =>
      set((state) => ({
        cart: state.cart.filter(
          (item) => item._id !== id
        ),
      })),
      clearCart: () => set({ cart: [] }),
   }),
   {
      name: "cart-storage",
   }
   
  
));

export default useCartStore;
