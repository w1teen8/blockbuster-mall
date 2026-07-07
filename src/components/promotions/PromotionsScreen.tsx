"use client";

import { useState } from "react";
import { Percent } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { PromotionCard } from "@/components/promotions/PromotionCard";
import { PromotionModal } from "@/components/promotions/PromotionModal";
import { EmptyState } from "@/components/ui-mall/EmptyState";
import type { Promotion } from "@/types";

export function PromotionsScreen() {
  const { promotions } = useMall();
  const [selected, setSelected] = useState<Promotion | null>(null);

  return (
    <div className="pb-8">
      <div className="px-5 pt-4">
        <h1 className="font-display text-2xl" style={{ color: "var(--foreground)" }}>
          Акції
        </h1>
        <p className="mt-1 text-[13px]" style={{ color: "var(--muted-foreground)" }}>
          Актуальні пропозиції від магазинів та ресторанів
        </p>
      </div>

      {promotions.length === 0 ? (
        <EmptyState icon={Percent} title="Наразі немає акцій" description="Зазирніть трохи пізніше" />
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 px-5">
          {promotions.map((promotion) => (
            <PromotionCard key={promotion.id} promotion={promotion} onClick={() => setSelected(promotion)} />
          ))}
        </div>
      )}

      <PromotionModal promotion={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </div>
  );
}
