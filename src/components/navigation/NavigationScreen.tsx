"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X, Clock3, DoorOpen, SquareParking, Navigation2, RotateCcw, Compass, ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useParkingStore } from "@/store/useParkingStore";
import { Chip } from "@/components/ui-mall/Chip";
import { FloorMap, type OriginKind } from "@/components/navigation/FloorMap";
import { FloorTabs } from "@/components/navigation/FloorTabs";
import { StoreLogoTile } from "@/components/ui-mall/StoreLogoTile";
import { getCategoryIcon } from "@/lib/category-icons";
import { isOpenNow } from "@/lib/time";
import { EmptyState } from "@/components/ui-mall/EmptyState";

export function NavigationScreen() {
  const searchParams = useSearchParams();
  const { mallId, stores, categories, floors } = useMall();
  const retailFloors = useMemo(() => floors.filter((f) => f.kind !== "parking").sort((a, b) => a.level - b.level), [floors]);
  const savedSpot = useParkingStore((s) => s.savedSpotByMall[mallId]);
  const globalDestinationId = useNavigationStore((s) => s.destinationStoreId);
  const requestId = useNavigationStore((s) => s.requestId);
  const clearGlobalRoute = useNavigationStore((s) => s.clearRoute);

  const floorParam = searchParams.get("floor");
  const [floorId, setFloorId] = useState(
    (floorParam && floors.some((f) => f.id === floorParam) ? floorParam : retailFloors[0]?.id) ?? ""
  );
  const [destinationStoreId, setDestinationStoreId] = useState<string | null>(null);
  const [originKind, setOriginKind] = useState<OriginKind>(savedSpot ? "elevator" : "entrance");
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [openNow, setOpenNow] = useState(false);

  const activeFloor = floors.find((f) => f.id === floorId);

  const resetRoute = () => {
    setDestinationStoreId(null);
    setQuery("");
    setCategoryId(null);
    setOpenNow(false);
  };

  // Reset the viewed floor and any active route when the active mall changes.
  useEffect(() => {
    if (!floors.some((f) => f.id === floorId)) {
      setFloorId(retailFloors[0]?.id ?? "");
      setDestinationStoreId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mallId]);

  // Pull in a route requested from a store card / detail page elsewhere in the app.
  useEffect(() => {
    if (!globalDestinationId) return;
    const store = stores.find((s) => s.id === globalDestinationId);
    if (store) {
      setDestinationStoreId(store.id);
      setFloorId(store.floorId);
    }
    clearGlobalRoute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestId]);

  const floorStores = useMemo(() => stores.filter((s) => s.floorId === floorId), [stores, floorId]);

  const candidateIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    return new Set(
      floorStores
        .filter((s) => {
          if (q && !s.name.toLowerCase().includes(q)) return false;
          if (categoryId && s.categoryId !== categoryId) return false;
          if (openNow && !isOpenNow(s.hours)) return false;
          return true;
        })
        .map((s) => s.id)
    );
  }, [floorStores, query, categoryId, openNow]);

  const destination = stores.find((s) => s.id === destinationStoreId);
  const destinationFloor = floors.find((f) => f.id === destination?.floorId);
  const destinationCategory = categories.find((c) => c.id === destination?.categoryId);

  const entryLevel = useMemo(() => {
    const groundLevels = floors.filter((f) => f.level > 0).map((f) => f.level);
    return groundLevels.length > 0 ? Math.min(...groundLevels) : 0;
  }, [floors]);
  const floorDiff = destinationFloor ? destinationFloor.level - entryLevel : 0;

  const candidateList = floorStores.filter((s) => candidateIds.has(s.id));

  return (
    <div className="pb-8">
      <div className="px-5 pt-4">
        <h1 className="font-display text-2xl" style={{ color: "var(--foreground)" }}>
          Навігація
        </h1>
        <p className="mt-1 text-[13px]" style={{ color: "var(--muted-foreground)" }}>
          Оберіть звідки та куди прокласти маршрут
        </p>
      </div>

      <div className="mt-4 flex gap-2 px-5">
        <Chip active={originKind === "entrance"} onClick={() => setOriginKind("entrance")} className="flex-1 justify-center">
          <DoorOpen size={14} /> Від входу
        </Chip>
        <Chip active={originKind === "elevator"} onClick={() => setOriginKind("elevator")} className="flex-1 justify-center">
          <SquareParking size={14} /> З паркінгу
        </Chip>
      </div>

      <div className="mt-3">
        <FloorTabs
          floors={floors}
          activeFloorId={floorId}
          onChange={(id) => {
            setFloorId(id);
            if (destination && destination.floorId !== id) setDestinationStoreId(null);
          }}
        />
      </div>

      <div className="mt-4">
        <FloorMap
          stores={floorStores}
          highlightedIds={candidateIds}
          destinationStoreId={destinationStoreId}
          originKind={originKind}
          onSelectStore={setDestinationStoreId}
        />
      </div>

      <div className="mt-3 px-5">
        <div
          className="flex items-center gap-2.5 rounded-[var(--radius-button)] px-4 py-2.5"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <Search size={16} style={{ color: "var(--muted-foreground)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              activeFloor?.kind === "parking"
                ? `Пошук на паркінгу ${activeFloor.shortLabel}`
                : `Пошук на ${activeFloor?.shortLabel ?? ""} поверсі`
            }
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Очистити">
              <X size={15} style={{ color: "var(--muted-foreground)" }} />
            </button>
          )}
        </div>
      </div>

      <div className="mall-scroll mt-2.5 flex gap-2 overflow-x-auto px-5">
        <Chip active={categoryId === null} onClick={() => setCategoryId(null)}>
          Усі категорії
        </Chip>
        {categories
          .filter((c) => floorStores.some((s) => s.categoryId === c.id))
          .map((cat) => {
            const Icon = getCategoryIcon(cat.icon);
            return (
              <Chip key={cat.id} active={categoryId === cat.id} onClick={() => setCategoryId(cat.id === categoryId ? null : cat.id)}>
                <Icon size={13} /> {cat.name}
              </Chip>
            );
          })}
        <Chip active={openNow} onClick={() => setOpenNow((v) => !v)}>
          <Clock3 size={13} /> Зараз відкрито
        </Chip>
      </div>

      {candidateList.length > 0 && (
        <div className="mall-scroll mt-3 flex gap-2.5 overflow-x-auto px-5">
          {candidateList.map((store) => (
            <button
              key={store.id}
              onClick={() => setDestinationStoreId(store.id)}
              className="flex w-[76px] shrink-0 flex-col items-center gap-1.5"
            >
              <StoreLogoTile name={store.name} accent={store.accent} size="sm" className={store.id === destinationStoreId ? "ring-2 ring-offset-2" : ""} />
              <span
                className="line-clamp-1 text-center text-[11px] font-medium"
                style={{ color: store.id === destinationStoreId ? "var(--primary)" : "var(--foreground)" }}
              >
                {store.name}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 px-5">
        {destination ? (
          <div className="space-y-2.5">
            {floorDiff !== 0 && destinationFloor && (
              <div
                className="flex items-center gap-3 rounded-[var(--radius-card)] p-3.5"
                style={{ background: "var(--muted)" }}
              >
                {floorDiff > 0 ? (
                  <ArrowUpCircle size={20} style={{ color: "var(--primary)" }} />
                ) : (
                  <ArrowDownCircle size={20} style={{ color: "var(--primary)" }} />
                )}
                <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                  {floorDiff > 0 ? "Підніміться" : "Спустіться"} ліфтом або ескалатором на{" "}
                  <span className="font-bold">{destinationFloor.label}</span>
                </p>
              </div>
            )}
            <div
              className="flex items-center gap-3 rounded-[var(--radius-card)] p-3.5"
              style={{ background: "var(--chip-bg)", border: "1px solid var(--primary)" }}
            >
              <StoreLogoTile name={destination.name} accent={destination.accent} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                  <Navigation2 size={13} style={{ color: "var(--primary)" }} /> {destination.name}
                </p>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {destinationFloor?.label} · {destination.unit} · {destinationCategory?.name}
                </p>
              </div>
            </div>
            <button
              onClick={resetRoute}
              className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] py-3 text-sm font-semibold"
              style={{ background: "var(--muted)", color: "var(--foreground)" }}
            >
              <RotateCcw size={15} />
              Скинути маршрут
            </button>
          </div>
        ) : (
          <EmptyState
            icon={Compass}
            title="Оберіть магазин призначення"
            description="Знайдіть магазин у списку вище або торкніться позначки на карті"
          />
        )}
      </div>
    </div>
  );
}
