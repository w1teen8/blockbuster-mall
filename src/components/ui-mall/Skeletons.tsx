import { cn } from "@/lib/utils";

function Block({ className }: { className?: string }) {
  return <div className={cn("mall-skeleton rounded-[var(--radius-chip)]", className)} />;
}

export function StoreCardSkeleton() {
  return (
    <div
      className="flex items-center gap-3 rounded-[var(--radius-card)] p-3"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <Block className="h-14 w-14 shrink-0" />
      <div className="flex-1 space-y-2">
        <Block className="h-3.5 w-2/3 rounded-full" />
        <Block className="h-3 w-1/3 rounded-full" />
      </div>
    </div>
  );
}

export function PromoCardSkeleton() {
  return (
    <div
      className="w-[240px] shrink-0 space-y-3 rounded-[var(--radius-card)] p-4"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <Block className="h-24 w-full rounded-[calc(var(--radius-card)-8px)]" />
      <Block className="h-3.5 w-4/5 rounded-full" />
      <Block className="h-3 w-2/5 rounded-full" />
    </div>
  );
}

export function NewsCardSkeleton() {
  return (
    <div
      className="flex gap-3 rounded-[var(--radius-card)] p-3"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <Block className="h-16 w-16 shrink-0" />
      <div className="flex-1 space-y-2 py-1">
        <Block className="h-3 w-1/4 rounded-full" />
        <Block className="h-3.5 w-full rounded-full" />
        <Block className="h-3.5 w-2/3 rounded-full" />
      </div>
    </div>
  );
}

export function ListSkeleton({
  Item,
  count = 4,
}: {
  Item: React.ComponentType;
  count?: number;
}) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <Item key={i} />
      ))}
    </div>
  );
}
