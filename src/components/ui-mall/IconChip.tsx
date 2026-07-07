import { cn } from "@/lib/utils";
import { useMall } from "@/hooks/useMall";
import type { LucideIcon } from "lucide-react";

interface IconChipProps {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
  tone?: "primary" | "muted" | "accent";
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "h-8 w-8", icon: 16 },
  md: { box: "h-11 w-11", icon: 20 },
  lg: { box: "h-14 w-14", icon: 26 },
};

export function IconChip({ icon: Icon, size = "md", tone = "primary", className }: IconChipProps) {
  const { theme } = useMall();
  const isCircle = theme.iconStyle === "circle-filled";
  const dims = SIZE_MAP[size];

  const background =
    tone === "primary" ? "var(--chip-bg)" : tone === "accent" ? "color-mix(in srgb, var(--accent) 16%, transparent)" : "var(--muted)";
  const color = tone === "primary" ? "var(--primary)" : tone === "accent" ? "var(--accent)" : "var(--muted-foreground)";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        isCircle ? "rounded-full" : "rounded-[14px]",
        dims.box,
        className
      )}
      style={{ background }}
    >
      <Icon size={dims.icon} style={{ color }} strokeWidth={2.1} />
    </span>
  );
}
