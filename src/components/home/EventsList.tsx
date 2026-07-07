import Link from "next/link";
import { Percent, Newspaper } from "lucide-react";
import type { Promotion, NewsArticle } from "@/types";
import { IconChip } from "@/components/ui-mall/IconChip";
import { formatShortDate } from "@/lib/time";

interface EventsListProps {
  promotions: Promotion[];
  news: NewsArticle[];
}

export function EventsList({ promotions, news }: EventsListProps) {
  const items = [
    ...promotions.slice(0, 2).map((p) => ({
      id: `promo-${p.id}`,
      href: "/promotions",
      title: p.title,
      subtitle: `Діє до ${formatShortDate(p.validUntil)}`,
      kind: "promo" as const,
    })),
    ...news.slice(0, 2).map((n) => ({
      id: `news-${n.id}`,
      href: `/news/${n.id}`,
      title: n.title,
      subtitle: formatShortDate(n.date),
      kind: "news" as const,
    })),
  ];

  return (
    <div className="mt-1 space-y-2.5 px-5">
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className="flex items-center gap-3 rounded-[calc(var(--radius-card)-6px)] p-3"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <IconChip icon={item.kind === "promo" ? Percent : Newspaper} tone={item.kind === "promo" ? "accent" : "primary"} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium" style={{ color: "var(--foreground)" }}>
              {item.title}
            </p>
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              {item.subtitle}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
