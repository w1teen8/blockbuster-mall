import { Percent } from "lucide-react";
import { motion } from "framer-motion";
import type { Promotion } from "@/types";
import { formatShortDate } from "@/lib/time";

export function PromotionCard({ promotion, onClick }: { promotion: Promotion; onClick: () => void }) {
  return (
    <motion.button
      layout
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full overflow-hidden rounded-[var(--radius-card)] text-left"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div
        className="relative flex h-28 items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${promotion.accent} 0%, color-mix(in srgb, ${promotion.accent} 40%, black) 100%)` }}
      >
        <Percent size={32} className="opacity-30" style={{ color: "#fff" }} />
        {promotion.badge && (
          <span
            className="absolute left-3 top-3 rounded-[var(--radius-chip)] px-2.5 py-1 text-xs font-bold"
            style={{ background: "rgba(0,0,0,0.35)", color: "#fff" }}
          >
            {promotion.badge}
          </span>
        )}
      </div>
      <div className="p-3.5">
        <p className="text-sm font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
          {promotion.title}
        </p>
        <p className="mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
          Діє до {formatShortDate(promotion.validUntil)}
        </p>
      </div>
    </motion.button>
  );
}
