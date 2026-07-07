"use client";

import { motion } from "framer-motion";
import type { Floor } from "@/types";

interface FloorTabsProps {
  floors: Floor[];
  activeFloorId: string;
  onChange: (floorId: string) => void;
}

export function FloorTabs({ floors, activeFloorId, onChange }: FloorTabsProps) {
  const sorted = [...floors].sort((a, b) => a.level - b.level);

  return (
    <div
      className="mx-5 flex gap-1 rounded-[var(--radius-button)] p-1"
      style={{ background: "var(--muted)" }}
    >
      {sorted.map((floor) => {
        const active = floor.id === activeFloorId;
        return (
          <button
            key={floor.id}
            onClick={() => onChange(floor.id)}
            className="relative flex-1 rounded-[calc(var(--radius-button)-2px)] py-2 text-sm font-semibold transition-colors"
            style={{ color: active ? "var(--primary-foreground)" : "var(--foreground)" }}
          >
            {active && (
              <motion.span
                layoutId="floor-tab-active"
                className="absolute inset-0 rounded-[calc(var(--radius-button)-2px)]"
                style={{ background: "var(--primary)" }}
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10">{floor.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
