
import { create } from "zustand";

const useCartStore = create((set) => ({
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
}));

export default useCartStore;
