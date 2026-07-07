"use client";

import { Search, X, Clock3 } from "lucide-react";
import type { Category, Floor } from "@/types";
import { getCategoryIcon } from "@/lib/category-icons";
import { Chip } from "@/components/ui-mall/Chip";

interface StoreFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  categories: Category[];
  categoryId: string | null;
  onCategoryChange: (id: string | null) => void;
  floors: Floor[];
  floorId: string | null;
  onFloorChange: (id: string | null) => void;
  openNow: boolean;
  onOpenNowChange: (value: boolean) => void;
  autoFocus?: boolean;
}

export function StoreFilters({
  query,
  onQueryChange,
  categories,
  categoryId,
  onCategoryChange,
  floors,
  floorId,
  onFloorChange,
  openNow,
  onOpenNowChange,
  autoFocus,
}: StoreFiltersProps) {
  return (
    <div className="space-y-3">
      <div
        className="mx-5 flex items-center gap-2.5 rounded-[var(--radius-button)] px-4 py-2.5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <Search size={17} style={{ color: "var(--muted-foreground)" }} />
        <input
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Пошук магазинів, брендів, ресторанів…"
          className="w-full bg-transparent text-sm outline-none"
          style={{ color: "var(--foreground)" }}
        />
        {query && (
          <button onClick={() => onQueryChange("")} aria-label="Очистити">
            <X size={16} style={{ color: "var(--muted-foreground)" }} />
          </button>
        )}
      </div>

      <div className="mall-scroll flex gap-2 overflow-x-auto px-5">
        <Chip active={categoryId === null} onClick={() => onCategoryChange(null)}>
          Усі категорії
        </Chip>
        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat.icon);
          return (
            <Chip key={cat.id} active={categoryId === cat.id} onClick={() => onCategoryChange(cat.id === categoryId ? null : cat.id)}>
              <Icon size={13} />
              {cat.name}
            </Chip>
          );
        })}
      </div>

      <div className="mall-scroll flex gap-2 overflow-x-auto px-5">
        <Chip active={floorId === null} onClick={() => onFloorChange(null)}>
          Усі поверхи
        </Chip>
        {floors
          .filter((f) => f.kind !== "parking")
          .map((floor) => (
            <Chip key={floor.id} active={floorId === floor.id} onClick={() => onFloorChange(floor.id === floorId ? null : floor.id)}>
              {floor.shortLabel} поверх
            </Chip>
          ))}
        <Chip active={openNow} onClick={() => onOpenNowChange(!openNow)}>
          <Clock3 size={13} />
          Зараз відкрито
        </Chip>
      </div>
    </div>
  );
}
