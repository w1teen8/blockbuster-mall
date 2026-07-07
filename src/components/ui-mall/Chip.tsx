import { cn } from "@/lib/utils";

export function Chip({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn("flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-button)] px-3.5 py-2 text-[13px] font-medium transition-colors", className)}
      style={{
        background: active ? "var(--primary)" : "var(--card)",
        color: active ? "var(--primary-foreground)" : "var(--foreground)",
        border: active ? "1px solid transparent" : "1px solid var(--border)",
      }}
    >
      {children}
    </button>
  );
}
