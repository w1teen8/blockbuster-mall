"use client";

import { toast } from "sonner";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer";
import { generateSpotGrid } from "@/lib/parking";
import { useMall } from "@/hooks/useMall";
import { useParkingStore } from "@/store/useParkingStore";
import type { ParkingLevel } from "@/types";

export function SpotPickerSheet({
  level,
  open,
  onOpenChange,
}: {
  level: ParkingLevel | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { mallId } = useMall();
  const saveSpot = useParkingStore((s) => s.saveSpot);
  const slots = level ? generateSpotGrid(level.id) : [];

  return (
    <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
      <DrawerContent className="mx-auto max-w-[430px] border-0" style={{ background: "var(--card)" }}>
        <DrawerHeader>
          <DrawerTitle style={{ color: "var(--foreground)" }}>Оберіть місце — {level?.label}</DrawerTitle>
          <DrawerDescription>Торкніться вільного місця, щоб зберегти авто</DrawerDescription>
        </DrawerHeader>
        <div className="grid grid-cols-6 gap-2 px-4 pb-6">
          {slots.map((slot) => (
            <button
              key={slot.code}
              disabled={slot.occupied}
              onClick={() => {
                if (!level) return;
                saveSpot(mallId, { levelId: level.id, spot: slot.code, savedAt: new Date().toISOString() });
                toast.success(`Місце ${slot.code} на рівні ${level.label} збережено`);
                onOpenChange(false);
              }}
              className="flex aspect-[3/4] flex-col items-center justify-center rounded-[8px] text-[11px] font-semibold disabled:opacity-40"
              style={{
                background: slot.occupied ? "var(--muted)" : "color-mix(in srgb, var(--success) 16%, var(--card))",
                color: slot.occupied ? "var(--muted-foreground)" : "var(--success)",
                border: "1px solid var(--border)",
              }}
            >
              {slot.code}
            </button>
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
