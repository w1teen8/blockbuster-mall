"use client";

import { motion } from "framer-motion";
import { generateSpotGrid } from "@/lib/parking";

const EXIT_POINT = { x: 50, y: 95 };

export function ParkingSpotMap({ levelId, spotCode }: { levelId: string; spotCode: string }) {
  const slots = generateSpotGrid(levelId);
  const target = slots.find((s) => s.code === spotCode) ?? slots[0];
  const midY = (EXIT_POINT.y + target.y) / 2;
  const path = `M ${EXIT_POINT.x} ${EXIT_POINT.y} L ${EXIT_POINT.x} ${midY} L ${target.x} ${midY} L ${target.x} ${target.y}`;

  return (
    <div
      className="relative overflow-hidden rounded-[var(--radius-card)]"
      style={{ background: "var(--card)", border: "1px solid var(--border)", aspectRatio: "10 / 9" }}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {slots.map((slot) => (
          <rect
            key={slot.code}
            x={slot.x - 4.2}
            y={slot.y - 6}
            width="8.4"
            height="12"
            rx="1.4"
            fill={slot.code === target.code ? "var(--primary)" : slot.occupied ? "var(--muted)" : "color-mix(in srgb, var(--success) 20%, var(--card))"}
            stroke="var(--border)"
            strokeWidth="0.4"
          />
        ))}

        <motion.path
          d={path}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="3 2.4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />

        <circle cx={EXIT_POINT.x} cy={EXIT_POINT.y} r="3.4" fill="var(--accent)" />
        <motion.circle
          cx={target.x}
          cy={target.y}
          r="5.6"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="0.8"
          initial={{ scale: 0.6, opacity: 0.9 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}
