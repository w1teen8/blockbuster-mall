import type { MallDataBundle } from "@/types";
import { blockbusterInfo } from "./info";
import { blockbusterFloors } from "./floors";
import { blockbusterCategories } from "./categories";
import { blockbusterStores } from "./stores";
import { blockbusterPromotions } from "./promotions";
import { blockbusterNewsCategories, blockbusterNews } from "./news";
import { blockbusterParkingLevels } from "./parking";

export const blockbusterBundle: MallDataBundle = {
  info: blockbusterInfo,
  floors: blockbusterFloors,
  categories: blockbusterCategories,
  stores: blockbusterStores,
  promotions: blockbusterPromotions,
  newsCategories: blockbusterNewsCategories,
  news: blockbusterNews,
  parkingLevels: blockbusterParkingLevels,
  quickCategoryIds: ["fashion", "footwear", "beauty", "food", "entertainment", "grocery"],
};
