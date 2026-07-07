import { blockbusterBundle } from "@/data/blockbuster";

export function useMall() {
  const bundle = blockbusterBundle;

  return {
    mallId: bundle.info.id,
    bundle,
    info: bundle.info,
    theme: bundle.info.theme,
    floors: bundle.floors,
    categories: bundle.categories,
    stores: bundle.stores,
    promotions: bundle.promotions,
    news: bundle.news,
    newsCategories: bundle.newsCategories,
    parkingLevels: bundle.parkingLevels,
    quickCategoryIds: bundle.quickCategoryIds,
  };
}
