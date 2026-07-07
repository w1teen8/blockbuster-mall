"use client";

import { useMemo, useState } from "react";
import { Newspaper } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { NewsCard } from "@/components/news/NewsCard";
import { Chip } from "@/components/ui-mall/Chip";
import { EmptyState } from "@/components/ui-mall/EmptyState";

export function NewsScreen() {
  const { news, newsCategories } = useMall();
  const [categoryId, setCategoryId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (categoryId ? news.filter((n) => n.categoryId === categoryId) : news),
    [news, categoryId]
  );

  return (
    <div className="pb-8">
      <div className="px-5 pt-4">
        <h1 className="font-display text-2xl" style={{ color: "var(--foreground)" }}>
          Новини
        </h1>
        <p className="mt-1 text-[13px]" style={{ color: "var(--muted-foreground)" }}>
          Що нового у ТРЦ
        </p>
      </div>

      <div className="mall-scroll mt-4 flex gap-2 overflow-x-auto px-5">
        <Chip active={categoryId === null} onClick={() => setCategoryId(null)}>
          Усі новини
        </Chip>
        {newsCategories.map((cat) => (
          <Chip key={cat.id} active={categoryId === cat.id} onClick={() => setCategoryId(cat.id === categoryId ? null : cat.id)}>
            {cat.name}
          </Chip>
        ))}
      </div>

      <div className="mt-3 space-y-2.5 px-5">
        {filtered.length === 0 ? (
          <EmptyState icon={Newspaper} title="Новин не знайдено" description="Спробуйте іншу категорію" />
        ) : (
          filtered.map((article) => (
            <NewsCard key={article.id} article={article} category={newsCategories.find((c) => c.id === article.categoryId)} />
          ))
        )}
      </div>
    </div>
  );
}
