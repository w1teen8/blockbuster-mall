import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  favoritesByMall: Record<string, string[]>;
  isFavorite: (mallId: string, storeId: string) => boolean;
  toggleFavorite: (mallId: string, storeId: string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoritesByMall: {},
      isFavorite: (mallId, storeId) => {
        return Boolean(get().favoritesByMall[mallId]?.includes(storeId));
      },
      toggleFavorite: (mallId, storeId) => {
        set((state) => {
          const current = state.favoritesByMall[mallId] ?? [];
          const next = current.includes(storeId)
            ? current.filter((id) => id !== storeId)
            : [...current, storeId];
          return {
            favoritesByMall: { ...state.favoritesByMall, [mallId]: next },
          };
        });
      },
    }),
    { name: "mall-app:favorites" }
  )
);
