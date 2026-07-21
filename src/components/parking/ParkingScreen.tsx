"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Car, Navigation2, Trash2, Timer, Wallet, CheckCircle2 } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { useParkingStore } from "@/store/useParkingStore";
import { ParkingLevelCard } from "@/components/parking/ParkingLevelCard";
import { SpotPickerSheet } from "@/components/parking/SpotPickerSheet";
import { ParkingSpotMap } from "@/components/parking/ParkingSpotMap";
import { ParkingPaymentModal } from "@/components/parking/ParkingPaymentModal";
import { computeParkingBilling, formatDuration } from "@/lib/parkingBilling";

export function ParkingScreen() {
  const { mallId, info, parkingLevels } = useMall();
  const savedSpot = useParkingStore((s) => s.savedSpotByMall[mallId]);
  const clearSpot = useParkingStore((s) => s.clearSpot);
  const payForParking = useParkingStore((s) => s.payForParking);

  const [activeLevelId, setActiveLevelId] = useState(parkingLevels[0]?.id ?? "");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!parkingLevels.some((l) => l.id === activeLevelId)) {
      setActiveLevelId(parkingLevels[0]?.id ?? "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mallId]);

  useEffect(() => {
    if (!savedSpot) return;
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, [savedSpot]);

  const activeLevel = parkingLevels.find((l) => l.id === activeLevelId) ?? null;
  const savedLevel = savedSpot ? parkingLevels.find((l) => l.id === savedSpot.levelId) : undefined;

  const billing = savedSpot
    ? computeParkingBilling(savedSpot.savedAt, info.parkingFreeMinutes, info.parkingRatePerHour, savedSpot.paidAmount ?? 0, now)
    : null;

  return (
    <div className="pb-8">
      <div className="px-5 pt-4">
        <h1 className="font-display text-2xl" style={{ color: "var(--foreground)" }}>
          Парковка
        </h1>
        <p className="mt-1 text-[13px]" style={{ color: "var(--muted-foreground)" }}>
          Вільні місця та зарядні станції в режимі реального часу
        </p>
      </div>

      {savedSpot && savedLevel && billing ? (
        <div className="mt-4 px-5">
          <div
            className="rounded-[var(--radius-card)] p-4"
            style={{ background: "var(--chip-bg)", border: "1px solid var(--primary)" }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-chip)]"
                style={{ background: "var(--primary)" }}
              >
                <Car size={19} style={{ color: "var(--primary-foreground)" }} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold" style={{ color: "var(--foreground)" }}>
                  Місце {savedSpot.spot} · {savedLevel.label}
                </p>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  Збережено {new Date(savedSpot.savedAt).toLocaleString("uk-UA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              <button
                onClick={() => {
                  clearSpot(mallId);
                  toast("Місце автомобіля очищено");
                }}
                aria-label="Видалити збережене місце"
              >
                <Trash2 size={18} style={{ color: "var(--muted-foreground)" }} />
              </button>
            </div>

            <div className="mt-3">
              <ParkingSpotMap levelId={savedLevel.id} spotCode={savedSpot.spot} />
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[13px] font-medium" style={{ color: "var(--foreground)" }}>
              <Navigation2 size={14} style={{ color: "var(--primary)" }} />
              Маршрут прокладено від виходу до вашого авто
            </p>

            <div className="mt-3 flex items-center gap-3 rounded-[calc(var(--radius-card)-8px)] p-3.5" style={{ background: "var(--card)" }}>
              <Timer size={20} style={{ color: "var(--primary)" }} />
              <div className="min-w-0 flex-1">
                <p className="text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                  Ви на парковці
                </p>
                <p className="font-display text-lg tabular-nums" style={{ color: "var(--foreground)" }}>
                  {formatDuration(billing.elapsedMs)}
                </p>
              </div>
              {billing.isFree ? (
                <span className="rounded-[var(--radius-chip)] px-3 py-1 text-xs font-bold" style={{ background: "var(--success)", color: "var(--primary-foreground)" }}>
                  Безкоштовно ще {billing.freeMinutesLeft} хв
                </span>
              ) : billing.amountDue > 0 ? (
                <span className="rounded-[var(--radius-chip)] px-3 py-1 text-xs font-bold" style={{ background: "var(--warning)", color: "var(--primary-foreground)" }}>
                  До сплати {billing.amountDue} ₴
                </span>
              ) : (
                <span className="flex items-center gap-1 rounded-[var(--radius-chip)] px-3 py-1 text-xs font-bold" style={{ background: "var(--success)", color: "var(--primary-foreground)" }}>
                  <CheckCircle2 size={13} /> Оплачено
                </span>
              )}
            </div>

            {!billing.isFree && billing.amountDue > 0 && (
              <button
                onClick={() => setPaymentOpen(true)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] py-3 text-sm font-bold"
                style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
              >
                <Wallet size={16} />
                Сплатити {billing.amountDue} ₴
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 px-5">
          <p className="mb-2 text-[13px] font-medium" style={{ color: "var(--muted-foreground)" }}>
            Оберіть рівень паркінгу
          </p>
        </div>
      )}

      <div className="mt-2 space-y-2.5 px-5">
        {parkingLevels.map((level) => (
          <ParkingLevelCard key={level.id} level={level} active={activeLevelId === level.id} onClick={() => setActiveLevelId(level.id)} />
        ))}
      </div>

      {!savedSpot && (
        <div className="mt-4 px-5">
          <button
            onClick={() => setPickerOpen(true)}
            disabled={!activeLevel}
            className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] py-3.5 text-sm font-bold disabled:opacity-50"
            style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
          >
            <Car size={16} />
            Зберегти місце авто на {activeLevel?.label}
          </button>
        </div>
      )}

      <SpotPickerSheet level={activeLevel} open={pickerOpen} onOpenChange={setPickerOpen} />
      {billing && (
        <ParkingPaymentModal
          open={paymentOpen}
          onOpenChange={setPaymentOpen}
          amount={billing.amountDue}
          onConfirm={() => payForParking(mallId, billing.amountDue)}
        />
      )}
    </div>
  );
}
