"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { X, Clock, Store as StoreIcon, Navigation2 } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useMall } from "@/hooks/useMall";
import { useNavigationStore } from "@/store/useNavigationStore";
import { formatDayMonth, daysUntil } from "@/lib/time";
import type { Promotion } from "@/types";

export function PromotionModal({ promotion, onOpenChange }: { promotion: Promotion | null; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const { stores } = useMall();
  const requestRouteToStore = useNavigationStore((s) => s.requestRouteToStore);

  const store = promotion?.storeId ? stores.find((s) => s.id === promotion.storeId) : undefined;
  const daysLeft = promotion ? Math.max(0, daysUntil(promotion.validUntil)) : 0;

  return (
    <Dialog open={Boolean(promotion)} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[360px] gap-0 overflow-hidden rounded-[var(--radius-card)] p-0" showCloseButton={false} style={{ background: "var(--card)" }}>
        {promotion && (
          <>
            <div
              className="relative h-32"
              style={{ background: `linear-gradient(135deg, var(--hero-from) 0%, var(--hero-via) 55%, var(--hero-to) 100%)` }}
            >
              <button
                onClick={() => onOpenChange(false)}
                aria-label="Закрити"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full shadow-md"
                style={{ background: "var(--card)" }}
              >
                <X size={16} style={{ color: "var(--foreground)" }} />
              </button>
            </div>
            <div className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="flex items-center gap-1.5 rounded-[var(--radius-chip)] px-3 py-1.5 text-xs font-bold"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                >
                  <Clock size={13} />
                  Залишилось {daysLeft} дн.
                </span>
                {store && (
                  <span
                    className="flex items-center gap-1.5 rounded-[var(--radius-chip)] px-3 py-1.5 text-xs font-semibold"
                    style={{ border: "1px solid var(--border)", color: "var(--foreground)" }}
                  >
                    <StoreIcon size={13} style={{ color: "var(--muted-foreground)" }} />
                    {store.name}
                  </span>
                )}
              </div>

              <h2 className="mt-3 text-lg font-bold leading-snug" style={{ color: "var(--foreground)" }}>
                {promotion.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                {promotion.description}
              </p>

              <div
                className="mt-4 flex items-center gap-2.5 rounded-[calc(var(--radius-card)-10px)] px-3.5 py-3 text-sm"
                style={{ background: "var(--muted)", color: "var(--foreground)" }}
              >
                <Clock size={16} style={{ color: "var(--primary)" }} />
                Діє з {formatDayMonth(promotion.validFrom)} до {formatDayMonth(promotion.validUntil)}
              </div>

              {store && (
                <button
                  onClick={() => {
                    requestRouteToStore(store.id);
                    onOpenChange(false);
                    toast.success(`Маршрут до «${store.name}» побудовано`);
                    router.push("/navigation");
                  }}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] py-3 text-sm font-bold"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                >
                  <Navigation2 size={15} />
                  Побудувати маршрут
                </button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
