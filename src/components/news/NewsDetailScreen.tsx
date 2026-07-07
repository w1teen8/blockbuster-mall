"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Newspaper } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { formatDate } from "@/lib/time";
import { EmptyState } from "@/components/ui-mall/EmptyState";

export function NewsDetailScreen({ articleId }: { articleId: string }) {
  const router = useRouter();
  const { news, newsCategories } = useMall();
  const article = news.find((n) => n.id === articleId);

  if (!article) {
    return (
      <div className="px-5 pt-4">
        <button onClick={() => router.back()} className="mb-4">
          <ArrowLeft size={22} style={{ color: "var(--foreground)" }} />
        </button>
        <EmptyState
          icon={Newspaper}
          title="Новину не знайдено"
          action={
            <Link href="/news" className="text-sm font-semibold" style={{ color: "var(--primary)" }}>
              До всіх новин
            </Link>
          }
        />
      </div>
    );
  }

  const category = newsCategories.find((c) => c.id === article.categoryId);

  return (
    <div className="pb-8">
      <div
        className="relative h-36"
        style={{ background: `linear-gradient(135deg, ${article.accent} 0%, color-mix(in srgb, ${article.accent} 40%, black) 100%)` }}
      >
        <button
          onClick={() => router.back()}
          aria-label="Назад"
          className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full shadow-md"
          style={{ background: "var(--card)" }}
        >
          <ArrowLeft size={16} style={{ color: "var(--foreground)" }} />
        </button>
      </div>

      <div className="px-5 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <span
              className="rounded-[var(--radius-chip)] px-3 py-1.5 text-xs font-bold"
              style={{ background: article.accent, color: "#fff" }}
            >
              {category.name}
            </span>
          )}
          <span
            className="flex items-center gap-1.5 rounded-[var(--radius-chip)] px-3 py-1.5 text-xs font-semibold"
            style={{ border: "1px solid var(--border)", color: "var(--foreground)" }}
          >
            <CalendarDays size={13} style={{ color: "var(--muted-foreground)" }} />
            {formatDate(article.date)}
          </span>
        </div>

        <h1 className="mt-3 text-xl font-bold leading-snug" style={{ color: "var(--foreground)" }}>
          {article.title}
        </h1>

        <div className="mt-4 space-y-3.5">
          {article.body.map((paragraph, i) => (
            <p key={i} className="text-[14.5px] leading-relaxed" style={{ color: "var(--foreground)" }}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
