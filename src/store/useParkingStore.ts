import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SavedParkingSpot } from "@/types";

interface ParkingState {
  savedSpotByMall: Record<string, SavedParkingSpot | undefined>;
  saveSpot: (mallId: string, spot: SavedParkingSpot) => void;
  clearSpot: (mallId: string) => void;
  payForParking: (mallId: string, amount: number) => void;
}

export const useParkingStore = create<ParkingState>()(
  persist(
    (set) => ({
      savedSpotByMall: {},
      saveSpot: (mallId, spot) =>
        set((state) => ({
          savedSpotByMall: { ...state.savedSpotByMall, [mallId]: spot },
        })),
      clearSpot: (mallId) =>
        set((state) => ({
          savedSpotByMall: { ...state.savedSpotByMall, [mallId]: undefined },
        })),
      payForParking: (mallId, amount) =>
        set((state) => {
          const current = state.savedSpotByMall[mallId];
          if (!current) return state;
          return {
            savedSpotByMall: {
              ...state.savedSpotByMall,
              [mallId]: { ...current, paidAmount: (current.paidAmount ?? 0) + amount },
            },
          };
        }),
    }),
    { name: "mall-app:parking-spot" }
  )
);
