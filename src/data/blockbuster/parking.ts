import type { ParkingLevel } from "@/types";

export const blockbusterParkingLevels: ParkingLevel[] = [
  {
    id: "bb-parking-p1",
    floorId: "bb-p1",
    label: "Рівень P1",
    totalSpots: 4000,
    freeSpots: 1180,
    evChargers: 24,
    evChargersFree: 9,
  },
  {
    id: "bb-parking-p2",
    floorId: "bb-p2",
    label: "Рівень P2",
    totalSpots: 4000,
    freeSpots: 860,
    evChargers: 16,
    evChargersFree: 3,
  },
];
