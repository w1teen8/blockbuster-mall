import { Zap } from "lucide-react";
import type { ParkingLevel } from "@/types";
import { Progress } from "@/components/ui/progress";

export function ParkingLevelCard({
  level,
  active,
  onClick,
}: {
  level: ParkingLevel;
  active: boolean;
  onClick: () => void;
}) {
  const occupancyPct = Math.round(((level.totalSpots - level.freeSpots) / level.totalSpots) * 100);

  return (
    <button
      onClick={onClick}
      className="w-full rounded-[var(--radius-card)] p-4 text-left transition-colors"
      style={{
        background: active ? "var(--chip-bg)" : "var(--card)",
        border: active ? "1px solid var(--primary)" : "1px solid var(--border)",
      }}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold" style={{ color: "var(--foreground)" }}>
          {level.label}
        </p>
        <p className="text-sm font-semibold" style={{ color: "var(--success)" }}>
          {level.freeSpots.toLocaleString("uk-UA")} вільно
        </p>
      </div>
      <Progress value={occupancyPct} className="mt-2.5" />
      <div className="mt-2 flex items-center justify-between text-xs" style={{ color: "var(--muted-foreground)" }}>
        <span>Всього {level.totalSpots.toLocaleString("uk-UA")} місць</span>
        <span className="flex items-center gap-1">
          <Zap size={12} style={{ color: "var(--primary)" }} />
          {level.evChargersFree}/{level.evChargers} EV
        </span>
      </div>
    </button>
  );
}
