import type { Floor } from "@/types";

export const blockbusterFloors: Floor[] = [
  {
    id: "bb-p2",
    level: -1,
    label: "Паркінг P2",
    shortLabel: "P2",
    description: "Підземний паркінг, глибший рівень",
    kind: "parking",
    categoryIds: [],
  },
  {
    id: "bb-p1",
    level: 1,
    label: "Паркінг P1",
    shortLabel: "P1",
    description: "Перший поверх — паркінг та головний в'їзд",
    kind: "parking",
    categoryIds: [],
  },
  {
    id: "bb-1",
    level: 2,
    label: "2 поверх — Fashion Gallery",
    shortLabel: "2",
    description: "Одяг, взуття, краса, ювелірні прикраси, банк, товари для дому",
    kind: "retail",
    categoryIds: ["fashion", "footwear", "beauty", "jewelry", "home", "services", "grocery"],
  },
  {
    id: "bb-2",
    level: 3,
    label: "3 поверх — Розваги та родина",
    shortLabel: "3",
    description: "Galaxy, кінотеатр, електроніка, дитячі товари, фудкорт",
    kind: "entertainment",
    categoryIds: ["entertainment", "electronics", "kids", "food", "home"],
  },
];
