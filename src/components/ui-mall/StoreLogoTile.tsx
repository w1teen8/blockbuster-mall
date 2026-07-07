import { cn } from "@/lib/utils";

interface StoreLogoTileProps {
  name: string;
  accent: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-11 w-11 text-sm",
  md: "h-14 w-14 text-lg",
  lg: "h-20 w-20 text-2xl",
};

export function StoreLogoTile({ name, accent, size = "md", className }: StoreLogoTileProps) {
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-[var(--radius-chip)] font-display font-bold",
        SIZE_MAP[size],
        className
      )}
      style={{
        background: `linear-gradient(155deg, ${accent} 0%, color-mix(in srgb, ${accent} 55%, black) 100%)`,
        color: "#fff",
        textTransform: "none",
        letterSpacing: 0,
      }}
    >
      {initial}
    </div>
  );
}
