import Link from "next/link";
import { ChevronRight, SquareParking, Shirt, Ticket, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { Floor } from "@/types";
import { IconChip } from "@/components/ui-mall/IconChip";

const KIND_ICON: Record<Floor["kind"], LucideIcon> = {
  parking: SquareParking,
  retail: Shirt,
  entertainment: Ticket,
  food: UtensilsCrossed,
};

export function FloorsList({ floors }: { floors: Floor[] }) {
  const sorted = [...floors].sort((a, b) => b.level - a.level);

  return (
    <div className="mt-1 space-y-2 px-5">
      {sorted.map((floor) => (
        <Link
          key={floor.id}
          href={`/navigation?floor=${floor.id}`}
          className="flex items-center gap-3 rounded-[calc(var(--radius-card)-6px)] p-3"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <IconChip icon={KIND_ICON[floor.kind]} tone={floor.kind === "parking" ? "muted" : "primary"} />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
              {floor.label}
            </p>
            <p className="truncate text-xs" style={{ color: "var(--muted-foreground)" }}>
              {floor.description}
            </p>
          </div>
          <ChevronRight size={16} style={{ color: "var(--muted-foreground)" }} />
        </Link>
      ))}
    </div>
  );
}
