"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Store as StoreIcon } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { useFavoritesStore } from "@/store/useFavoritesStore";
import { StoreFilters } from "@/components/stores/StoreFilters";
import { StoreCard } from "@/components/stores/StoreCard";
import { EmptyState } from "@/components/ui-mall/EmptyState";
import { isOpenNow } from "@/lib/time";

const EMPTY_FAVORITES: string[] = [];

export function StoresScreen() {
  const params = useSearchParams();
  const { mallId, stores, categories, floors } = useMall();
  const favoriteIds = useFavoritesStore((s) => s.favoritesByMall[mallId] ?? EMPTY_FAVORITES);

  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(params.get("category"));
  const [floorId, setFloorId] = useState<string | null>(params.get("floor"));
  const [openNow, setOpenNow] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(params.get("favorites") === "1");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stores.filter((store) => {
      if (q && !store.name.toLowerCase().includes(q) && !store.tags.some((t) => t.includes(q))) return false;
      if (categoryId && store.categoryId !== categoryId) return false;
      if (floorId && store.floorId !== floorId) return false;
      if (openNow && !isOpenNow(store.hours)) return false;
      if (favoritesOnly && !favoriteIds.includes(store.id)) return false;
      return true;
    });
  }, [stores, query, categoryId, floorId, openNow, favoritesOnly, favoriteIds]);

  return (
    <div className="pb-8">
      <div className="px-5 pt-4">
        <h1 className="font-display text-2xl" style={{ color: "var(--foreground)" }}>
          Магазини
        </h1>
        <p className="mt-1 text-[13px]" style={{ color: "var(--muted-foreground)" }}>
          {stores.length} брендів, ресторанів та сервісів
        </p>
      </div>

      <div className="mt-4">
        <StoreFilters
          query={query}
          onQueryChange={setQuery}
          categories={categories}
          categoryId={categoryId}
          onCategoryChange={setCategoryId}
          floors={floors}
          floorId={floorId}
          onFloorChange={setFloorId}
          openNow={openNow}
          onOpenNowChange={setOpenNow}
          autoFocus={params.get("focus") === "1"}
        />
      </div>

      <div className="mt-2 flex items-center justify-between px-5">
        <button
          onClick={() => setFavoritesOnly((v) => !v)}
          className="text-[13px] font-medium underline-offset-2"
          style={{ color: favoritesOnly ? "var(--accent)" : "var(--muted-foreground)", textDecoration: favoritesOnly ? "underline" : "none" }}
        >
          {favoritesOnly ? "✓ Тільки обрані" : "Показати обрані"}
        </button>
        <span className="text-[12px]" style={{ color: "var(--muted-foreground)" }}>
          Знайдено: {filtered.length}
        </span>
      </div>

      <div className="mt-3 space-y-3 px-5">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <EmptyState
              key="empty"
              icon={StoreIcon}
              title="Нічого не знайдено"
              description="Спробуйте змінити пошуковий запит або фільтри"
            />
          ) : (
            filtered.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                floor={floors.find((f) => f.id === store.floorId)}
                category={categories.find((c) => c.id === store.categoryId)}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
