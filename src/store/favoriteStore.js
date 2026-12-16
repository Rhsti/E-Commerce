import { create } from "zustand";
import { persist } from "zustand/middleware";

const useFavoriteStore = create(
    persist((set) => ({
        favorites: [],
        addToFavorites: (product) => 
        set((state) => {
            const alreadyFavorite = state.favorites.some(
                (item) => item._id === product._id
            );
             if (alreadyFavorite) {
            return state;
          }
          return {
            favorites: [...state.favorites, product],
          };
       }),

        removeFromFavorites: (id) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (item) => item._id !== id
          ),
        })),
       clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: "favorite-storage",
    }
))

export default useFavoriteStore;