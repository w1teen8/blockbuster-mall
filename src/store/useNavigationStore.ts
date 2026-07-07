import { create } from "zustand";

export type RouteOriginKind = "entrance" | "parking" | "store";

export interface RouteOrigin {
  kind: RouteOriginKind;
  id: string;
  label: string;
  floorId: string;
}

interface NavigationState {
  origin: RouteOrigin | null;
  destinationStoreId: string | null;
  requestId: number;
  setOrigin: (origin: RouteOrigin) => void;
  requestRouteToStore: (storeId: string) => void;
  clearRoute: () => void;
}

export const useNavigationStore = create<NavigationState>()((set) => ({
  origin: null,
  destinationStoreId: null,
  requestId: 0,
  setOrigin: (origin) => set({ origin }),
  requestRouteToStore: (storeId) =>
    set((state) => ({ destinationStoreId: storeId, requestId: state.requestId + 1 })),
  clearRoute: () => set({ destinationStoreId: null }),
}));
