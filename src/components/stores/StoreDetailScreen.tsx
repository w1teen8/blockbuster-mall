"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, Navigation2, Clock, MapPin, Phone, Camera, Store as StoreIcon } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { useFavoritesStore } from "@/store/useFavoritesStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import { isOpenNow } from "@/lib/time";
import { getCategoryIcon } from "@/lib/category-icons";
import { EmptyState } from "@/components/ui-mall/EmptyState";

export function StoreDetailScreen({ storeId }: { storeId: string }) {
  const router = useRouter();
  const { mallId, stores, categories, floors } = useMall();
  const isFavorite = useFavoritesStore((s) => s.isFavorite(mallId, storeId));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const requestRouteToStore = useNavigationStore((s) => s.requestRouteToStore);

  const store = stores.find((s) => s.id === storeId);

  if (!store) {
    return (
      <div className="px-5 pt-4">
        <button onClick={() => router.back()} className="mb-4">
          <ArrowLeft size={22} style={{ color: "var(--foreground)" }} />
        </button>
        <EmptyState
          icon={StoreIcon}
          title="Магазин не знайдено"
          description="Можливо, він недоступний у поточному ТРЦ"
          action={
            <Link href="/stores" className="text-sm font-semibold" style={{ color: "var(--primary)" }}>
              До всіх магазинів
            </Link>
          }
        />
      </div>
    );
  }

  const category = categories.find((c) => c.id === store.categoryId);
  const floor = floors.find((f) => f.id === store.floorId);
  const CategoryIcon = category ? getCategoryIcon(category.icon) : StoreIcon;
  const open = isOpenNow(store.hours);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-8">
      <div
        className="relative px-5 pb-8 pt-4"
        style={{
          background: `linear-gradient(160deg, color-mix(in srgb, ${store.accent} 30%, var(--background)) 0%, var(--background) 85%)`,
        }}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex h-9 w-9 items-center justify-center rounded-full"
            style={{ background: "var(--card)" }}
          >
            <ArrowLeft size={19} style={{ color: "var(--foreground)" }} />
          </button>
          <button
            onClick={() => toggleFavorite(mallId, store.id)}
            className="flex h-9 w-9 items-center justify-center rounded-full"
            style={{ background: "var(--card)" }}
          >
            <Heart size={18} fill={isFavorite ? "var(--accent)" : "none"} style={{ color: isFavorite ? "var(--accent)" : "var(--foreground)" }} />
          </button>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[var(--radius-chip)] font-display text-3xl font-bold text-white"
            style={{ background: `linear-gradient(155deg, ${store.accent} 0%, color-mix(in srgb, ${store.accent} 55%, black) 100%)` }}
          >
            {store.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold" style={{ color: "var(--foreground)" }}>
              {store.name}
            </h1>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
              <CategoryIcon size={14} /> {category?.name}
            </p>
          </div>
        </div>
      </div>

      <div className="px-5">
        <div className="grid grid-cols-3 gap-2.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex aspect-square items-center justify-center rounded-[calc(var(--radius-card)-8px)]"
              style={{
                background: `linear-gradient(155deg, color-mix(in srgb, ${store.accent} ${25 - i * 5}%, var(--muted)) 0%, var(--muted) 100%)`,
              }}
            >
              <Camera size={22} style={{ color: "var(--muted-foreground)" }} />
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
          {store.description}
        </p>

        <div className="mt-5 space-y-2.5">
          <div className="flex items-center gap-3 rounded-[calc(var(--radius-card)-8px)] p-3" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <Clock size={17} style={{ color: open ? "var(--success)" : "var(--muted-foreground)" }} />
            <span className="text-sm" style={{ color: "var(--foreground)" }}>
              {open ? "Відкрито зараз" : "Зачинено"} · {store.hours.open}–{store.hours.close}
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-[calc(var(--radius-card)-8px)] p-3" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <MapPin size={17} style={{ color: "var(--primary)" }} />
            <span className="text-sm" style={{ color: "var(--foreground)" }}>
              {floor?.label} · приміщення {store.unit}
            </span>
          </div>
          {store.phone && (
            <a
              href={`tel:${store.phone}`}
              className="flex items-center gap-3 rounded-[calc(var(--radius-card)-8px)] p-3"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <Phone size={17} style={{ color: "var(--primary)" }} />
              <span className="text-sm" style={{ color: "var(--foreground)" }}>{store.phone}</span>
            </a>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {store.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[var(--radius-chip)] px-3 py-1 text-xs font-medium"
              style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
            >
              #{tag}
            </span>
          ))}
        </div>

        <button
          onClick={() => {
            requestRouteToStore(store.id);
            toast.success(`Маршрут до «${store.name}» побудовано`);
            router.push("/navigation");
          }}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] py-3.5 text-sm font-bold"
          style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
        >
          <Navigation2 size={16} />
          Побудувати маршрут
        </button>
      </div>
    </motion.div>
  );
}
