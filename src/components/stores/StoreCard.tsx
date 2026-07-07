"use client";

import Link from "next/link";
import { Heart, Navigation2 } from "lucide-react";
import { motion } from "framer-motion";
import type { MallStore, Floor, Category } from "@/types";
import { StoreLogoTile } from "@/components/ui-mall/StoreLogoTile";
import { isOpenNow } from "@/lib/time";
import { useFavoritesStore } from "@/store/useFavoritesStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useMall } from "@/hooks/useMall";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface StoreCardProps {
  store: MallStore;
  floor?: Floor;
  category?: Category;
}

export function StoreCard({ store, floor, category }: StoreCardProps) {
  const { mallId } = useMall();
  const router = useRouter();
  const isFavorite = useFavoritesStore((s) => s.isFavorite(mallId, store.id));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const requestRouteToStore = useNavigationStore((s) => s.requestRouteToStore);
  const open = isOpenNow(store.hours);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="rounded-[var(--radius-card)] p-3"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <Link href={`/stores/${store.id}`} className="flex items-center gap-3">
        <StoreLogoTile name={store.name} accent={store.accent} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            {store.name}
          </p>
          <p className="truncate text-xs" style={{ color: "var(--muted-foreground)" }}>
            {category?.name} · {floor?.shortLabel} поверх · {store.unit}
          </p>
          <span
            className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium"
            style={{ color: open ? "var(--success)" : "var(--muted-foreground)" }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: open ? "var(--success)" : "var(--muted-foreground)" }}
            />
            {open ? `Відкрито до ${store.hours.close}` : "Зачинено"}
          </span>
        </div>
        <button
          aria-label="Обране"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(mallId, store.id);
          }}
          className="p-1.5"
        >
          <Heart
            size={19}
            fill={isFavorite ? "var(--accent)" : "none"}
            style={{ color: isFavorite ? "var(--accent)" : "var(--muted-foreground)" }}
          />
        </button>
      </Link>
      <button
        onClick={() => {
          requestRouteToStore(store.id);
          toast.success(`Маршрут до «${store.name}» побудовано`);
          router.push("/navigation");
        }}
        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-[var(--radius-button)] py-2 text-[13px] font-semibold"
        style={{ background: "var(--chip-bg)", color: "var(--primary)" }}
      >
        <Navigation2 size={14} />
        Побудувати маршрут
      </button>
    </motion.div>
  );
}
