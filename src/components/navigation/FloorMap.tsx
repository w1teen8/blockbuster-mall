"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { MallStore } from "@/types";
import { useMall } from "@/hooks/useMall";

export const ORIGIN_POINTS = {
  entrance: { x: 50, y: 95, label: "Вхід" },
  elevator: { x: 50, y: 5, label: "Ліфт / Паркінг" },
} as const;

export type OriginKind = keyof typeof ORIGIN_POINTS;

const ZONES = [
  { x: 7, y: 7, width: 35, height: 46 },
  { x: 7, y: 58, width: 35, height: 31 },
  { x: 60, y: 58, width: 33, height: 31 },
];

interface FloorMapProps {
  stores: MallStore[];
  highlightedIds: Set<string>;
  destinationStoreId: string | null;
  originKind: OriginKind;
  onSelectStore: (storeId: string) => void;
}

function buildRoutePath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${to.y}`;
}

export function FloorMap({ stores, highlightedIds, destinationStoreId, originKind, onSelectStore }: FloorMapProps) {
  const { theme } = useMall();
  const [zoom, setZoom] = useState(1);
  const destination = stores.find((s) => s.id === destinationStoreId);
  const origin = ORIGIN_POINTS[originKind];
  const isDots = theme.pattern === "dots";

  return (
    <div
      className="relative mx-5 overflow-hidden rounded-[var(--radius-card)]"
      style={{ background: "var(--card)", border: "1px solid var(--border)", aspectRatio: "10 / 13" }}
    >
      <div className="absolute left-3 top-3 z-20 flex flex-col overflow-hidden rounded-[10px]" style={{ border: "1px solid var(--border)" }}>
        <button
          aria-label="Наблизити"
          onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.3).toFixed(2)))}
          className="flex h-8 w-8 items-center justify-center"
          style={{ background: "var(--card)", color: "var(--foreground)", borderBottom: "1px solid var(--border)" }}
        >
          <Plus size={15} />
        </button>
        <button
          aria-label="Віддалити"
          onClick={() => setZoom((z) => Math.max(1, +(z - 0.3).toFixed(2)))}
          className="flex h-8 w-8 items-center justify-center"
          style={{ background: "var(--card)", color: "var(--foreground)" }}
        >
          <Minus size={15} />
        </button>
      </div>

      <div
        className="h-full w-full transition-transform duration-200 ease-out"
        style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
          <defs>
            <pattern id="dots-pattern" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.6" fill="var(--border)" />
            </pattern>
            <pattern id="filmstrip-pattern" width="100" height="8" patternUnits="userSpaceOnUse">
              <rect width="100" height="8" fill="transparent" />
              {Array.from({ length: 20 }).map((_, i) => (
                <rect key={i} x={i * 5 + 1} y="1" width="2.4" height="2.4" rx="0.5" fill="var(--border)" />
              ))}
            </pattern>
          </defs>

          <rect x="0" y="0" width="100" height="100" fill={isDots ? "url(#dots-pattern)" : "var(--card)"} />
          {!isDots && (
            <>
              <rect x="0" y="0" width="100" height="8" fill="url(#filmstrip-pattern)" opacity="0.6" />
              <rect x="0" y="92" width="100" height="8" fill="url(#filmstrip-pattern)" opacity="0.6" />
            </>
          )}

          {/* room zones */}
          {ZONES.map((zone, i) => (
            <rect
              key={i}
              x={zone.x}
              y={zone.y}
              width={zone.width}
              height={zone.height}
              rx="3"
              fill="var(--muted)"
              opacity="0.7"
            />
          ))}

          {/* central corridor */}
          <rect x="46" y="6" width="8" height="88" fill="var(--muted)" opacity="0.5" rx="2" />

          {/* route */}
          {destination && (
            <motion.path
              key={destination.id + originKind}
              d={buildRoutePath(origin, { x: destination.mapX, y: destination.mapY })}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            />
          )}

          {/* origin markers */}
          {(Object.entries(ORIGIN_POINTS) as [OriginKind, typeof ORIGIN_POINTS[OriginKind]][]).map(([kind, point]) => (
            <circle
              key={kind}
              cx={point.x}
              cy={point.y}
              r="3"
              fill={kind === originKind ? "var(--card)" : "none"}
              stroke={kind === originKind ? "var(--accent)" : "var(--muted-foreground)"}
              strokeWidth="1.2"
              opacity={kind === originKind ? 1 : 0.35}
            />
          ))}

          {/* store pins */}
          {stores.map((store) => {
            const isDestination = store.id === destinationStoreId;
            const isHighlighted = highlightedIds.has(store.id);
            return (
              <g
                key={store.id}
                transform={`translate(${store.mapX}, ${store.mapY})`}
                opacity={isHighlighted || isDestination ? 1 : 0.28}
                onClick={() => onSelectStore(store.id)}
                className="cursor-pointer"
              >
                {isDestination && (
                  <motion.circle
                    r="5.2"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="0.8"
                    initial={{ scale: 0.6, opacity: 0.9 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <circle r="3.2" fill={isDestination ? "var(--primary)" : store.accent} stroke="var(--card)" strokeWidth="0.6" />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
