import Link from "next/link";
import { Newspaper } from "lucide-react";
import type { NewsArticle, NewsCategory } from "@/types";
import { formatShortDate } from "@/lib/time";

export function NewsCard({ article, category }: { article: NewsArticle; category?: NewsCategory }) {
  return (
    <Link
      href={`/news/${article.id}`}
      className="flex gap-3 rounded-[var(--radius-card)] p-3"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[calc(var(--radius-card)-10px)]"
        style={{ background: `linear-gradient(155deg, ${article.accent} 0%, color-mix(in srgb, ${article.accent} 45%, black) 100%)` }}
      >
        <Newspaper size={20} style={{ color: "#fff" }} className="opacity-80" />
      </div>
      <div className="min-w-0 flex-1 py-0.5">
        <div className="flex items-center gap-2">
          {category && (
            <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--primary)" }}>
              {category.name}
            </span>
          )}
          <span className="text-[11px]" style={{ color: "var(--muted-foreground)" }}>
            {formatShortDate(article.date)}
          </span>
        </div>
        <p className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
          {article.title}
        </p>
        <p className="mt-0.5 line-clamp-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
          {article.excerpt}
        </p>
      </div>
    </Link>
  );
}
